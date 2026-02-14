
const BASE_URL = 'https://api.smileagency.ge';
const STORAGE_KEY = 'smile_agency_master_data';

// Helper to get all data including team and content
const getMasterData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
};

const saveMasterData = (data: any) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const API = {
  async getContent(defaults: any) {
    const local = getMasterData();
    try {
      const response = await fetch(`${BASE_URL}/content`);
      if (response.ok) {
        const data = await response.json();
        saveMasterData({ ...local, content: data });
        return data;
      }
    } catch (e) {
      console.warn("Using offline content cache");
    }
    return local?.content || defaults;
  },

  async updateContent(data: any) {
    const local = getMasterData() || {};
    saveMasterData({ ...local, content: data });
    try {
      return await fetch(`${BASE_URL}/content/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    } catch (e) {
      return { ok: true, offline: true };
    }
  },

  async getTeam(defaults: any[]) {
    const local = getMasterData();
    try {
      const response = await fetch(`${BASE_URL}/team`);
      if (response.ok) {
        const data = await response.json();
        saveMasterData({ ...local, team: data });
        return data;
      }
    } catch (e) {
      console.warn("Using offline team cache");
    }
    return local?.team || defaults;
  },

  async updateTeam(teamData: any[]) {
    const local = getMasterData() || {};
    saveMasterData({ ...local, team: teamData });
    try {
      return await fetch(`${BASE_URL}/team/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teamData),
      });
    } catch (e) {
      return { ok: true, offline: true };
    }
  },

  async getLeads() {
    const local = getMasterData()?.leads || [];
    try {
      const response = await fetch(`${BASE_URL}/leads`);
      if (response.ok) return await response.json();
    } catch (e) {}
    return local;
  },

  async createLead(lead: any) {
    const local = getMasterData() || {};
    const leads = [lead, ...(local.leads || [])];
    saveMasterData({ ...local, leads });
    try {
      return await fetch(`${BASE_URL}/leads/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      });
    } catch (e) {
      return { ok: true };
    }
  },

  async deleteLead(id: number) {
    const local = getMasterData() || {};
    const leads = (local.leads || []).filter((l: any) => l.id !== id);
    saveMasterData({ ...local, leads });
    try {
      return await fetch(`${BASE_URL}/leads/delete/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { ok: true };
    }
  }
};
