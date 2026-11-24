-- 1. Create and select the database
CREATE DATABASE IF NOT EXISTS url_shortener;
USE url_shortener;

-- 2. Users Table (for JWT Authentication)
CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  refresh_token TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. URLs Table (Core URL Shortener)
CREATE TABLE IF NOT EXISTS urls (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NULL,
  original_url TEXT NOT NULL,
  short_code VARCHAR(16) NOT NULL UNIQUE,
  click_count BIGINT UNSIGNED NOT NULL DEFAULT 0,
  expires_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  -- Links each URL to a user (and deletes URLs if the user is deleted)
  CONSTRAINT fk_urls_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. Click Logs Table (For Analytics later)
CREATE TABLE IF NOT EXISTS click_logs (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  url_id BIGINT UNSIGNED NOT NULL,
  ip_hash VARCHAR(64),
  user_agent VARCHAR(512),
  referrer VARCHAR(512),
  clicked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_clicks_url FOREIGN KEY (url_id) REFERENCES urls(id) ON DELETE CASCADE
);
