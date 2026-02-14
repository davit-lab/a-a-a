-- Smile Agency Comprehensive Database
-- Engineered for Total Content Control (CMS)

CREATE DATABASE IF NOT EXISTS smile_agency_db;
USE smile_agency_db;

-- 1. Authentication Table
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. General Site Content (All texts and images)
CREATE TABLE IF NOT EXISTS site_sections (
    section_key VARCHAR(100) PRIMARY KEY,
    content_ka TEXT,
    content_en TEXT,
    image_url TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Medical Team Management
CREATE TABLE IF NOT EXISTS team_members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name_ka VARCHAR(255) NOT NULL,
    name_en VARCHAR(255) NOT NULL,
    role_ka VARCHAR(255) NOT NULL,
    role_en VARCHAR(255) NOT NULL,
    image_url TEXT,
    bio_ka TEXT,
    bio_en TEXT,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. Appointments & Leads
CREATE TABLE IF NOT EXISTS leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(100) NOT NULL,
    doctor_name VARCHAR(255),
    concern_reason VARCHAR(255),
    preferred_time VARCHAR(100),
    message TEXT,
    status ENUM('new', 'confirmed', 'completed', 'archived') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX (status)
) ENGINE=InnoDB;

-- 5. Pricing Table
CREATE TABLE IF NOT EXISTS price_list (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_ka VARCHAR(255),
    category_en VARCHAR(255),
    service_ka VARCHAR(255),
    service_en VARCHAR(255),
    price_value VARCHAR(100),
    sort_order INT DEFAULT 0
) ENGINE=InnoDB;

-- Initial Setup Data
INSERT INTO admins (username, password_hash) VALUES ('smile', 'smile2026_hashed');

-- Example content seeding
INSERT INTO site_sections (section_key, content_ka, content_en, image_url) VALUES 
('hero_main', 'მოგესალმებით', 'Welcome to', 'https://framerusercontent.com/images/hZGvcwu0k7zo07VbJwEmzsMH7c.jpg'),
('about_desc', 'Smile Agency - ეს არის ადგილი...', 'Smile Agency is a place...', 'https://framerusercontent.com/images/0JhnuSVKqzhBvoFbmldufpEA.jpg');
