CREATE TABLE click_event (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    element_id    VARCHAR(120) NOT NULL,
    element_label VARCHAR(255),
    page          VARCHAR(120) NOT NULL,
    session_id    VARCHAR(64),
    locale        VARCHAR(8),
    country       VARCHAR(2),
    user_agent    VARCHAR(255),
    referrer      VARCHAR(500),
    created_at    DATETIME(3)  NOT NULL,
    INDEX idx_click_created_at (created_at),
    INDEX idx_click_element    (element_id),
    INDEX idx_click_page       (page)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE contact_message (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name  VARCHAR(150) NOT NULL,
    email      VARCHAR(150) NOT NULL,
    company    VARCHAR(150),
    phone      VARCHAR(40),
    subject    VARCHAR(200) NOT NULL,
    message    TEXT         NOT NULL,
    locale     VARCHAR(8),
    ip_address VARCHAR(45),
    status     VARCHAR(20)  NOT NULL DEFAULT 'NEW',
    created_at DATETIME(3)  NOT NULL,
    INDEX idx_contact_status     (status),
    INDEX idx_contact_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE admin_user (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    username      VARCHAR(80)  NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role          VARCHAR(30)  NOT NULL DEFAULT 'ADMIN',
    enabled       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    DATETIME(3)  NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
