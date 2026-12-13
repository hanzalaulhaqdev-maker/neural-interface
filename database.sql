-- Neural Interface Database
-- Created for Codester-ready template

CREATE DATABASE IF NOT EXISTS neural_interface CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE neural_interface;

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    tech_stack VARCHAR(500),
    image VARCHAR(500) DEFAULT '',
    link VARCHAR(500) DEFAULT '#',
    category VARCHAR(100) DEFAULT 'Web',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Skills Table
CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    percentage INT NOT NULL DEFAULT 80,
    category VARCHAR(100) DEFAULT 'Frontend',
    icon VARCHAR(100) DEFAULT 'code',
    color VARCHAR(50) DEFAULT '#00f5ff'
);

-- Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(255) DEFAULT '',
    message TEXT NOT NULL,
    avatar VARCHAR(500) DEFAULT '',
    rating INT DEFAULT 5,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contacts Table
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(500) DEFAULT '',
    message TEXT NOT NULL,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_read TINYINT DEFAULT 0
);

-- Sample Data: Projects
INSERT INTO projects (title, description, tech_stack, category) VALUES
('Neural Commerce', 'AI-powered e-commerce platform with predictive analytics and real-time inventory management. Built for scale.', 'React, Node.js, MongoDB, TensorFlow', 'AI/ML'),
('Quantum Dashboard', 'Enterprise analytics dashboard with 3D data visualization, live feeds, and multi-tenant architecture.', 'Vue.js, D3.js, Python, PostgreSQL', 'Dashboard'),
('CyberChat Protocol', 'End-to-end encrypted messaging system with self-destructing messages and anonymous relay nodes.', 'WebSockets, Go, Redis, Docker', 'Security'),
('BioSync Wearable', 'iOS/Android app syncing with health wearables. Real-time biometric analysis with ML anomaly detection.', 'Flutter, Swift, TensorFlow Lite, Firebase', 'Mobile'),
('DeepMind CMS', 'Headless CMS with AI content generation, auto-SEO optimization, and multi-language support.', 'Next.js, GraphQL, Strapi, AWS', 'Web'),
('Phantom Pay Gateway', 'Crypto + fiat payment gateway supporting 50+ currencies with fraud detection neural network.', 'PHP, Laravel, Web3.js, MySQL', 'Fintech');

-- Sample Data: Skills
INSERT INTO skills (name, percentage, category, icon, color) VALUES
('JavaScript / TypeScript', 95, 'Frontend', 'js', '#f7df1e'),
('React & Next.js', 92, 'Frontend', 'react', '#00d8ff'),
('Python / ML', 88, 'Backend', 'python', '#3776ab'),
('Node.js', 90, 'Backend', 'node', '#339933'),
('PHP / Laravel', 85, 'Backend', 'php', '#8892be'),
('UI/UX Design', 87, 'Design', 'figma', '#f24e1e'),
('MySQL / PostgreSQL', 88, 'Database', 'database', '#336791'),
('Docker / DevOps', 80, 'DevOps', 'docker', '#2496ed'),
('Three.js / WebGL', 82, 'Creative', 'cube', '#049ef4'),
('AWS / Cloud', 78, 'DevOps', 'cloud', '#ff9900');

-- Sample Data: Testimonials
INSERT INTO testimonials (name, role, message, rating) VALUES
('Dr. Sarah Chen', 'CTO at NeuraLink Systems', 'The most visually stunning and technically robust template I have ever purchased. Our clients were blown away. The neural animations perfectly represented our AI brand identity.', 5),
('Marcus Volkov', 'Founder, CyberVault Security', 'Absolutely incredible attention to detail. The GSAP animations are buttery smooth, the code is clean and well-documented. Worth every penny and more.', 5),
('Aisha Okonkwo', 'Lead Designer at Phantom Labs', 'We customized this for our agency and deployed 8 client sites from it. The glassmorphism components are gorgeous and the responsive behavior is flawless.', 5),
('James Whitfield', 'Senior Dev at QuantumStack', 'Rare to find a template that is both beautiful AND has solid backend architecture. The PHP/MySQL integration is clean. Our dev team loved working with it.', 5);

-- Admin: Optional view for unread contacts
CREATE VIEW unread_contacts AS
SELECT id, name, email, subject, LEFT(message, 100) as preview, created_at
FROM contacts
WHERE is_read = 0
ORDER BY created_at DESC;
