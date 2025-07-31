-- Create notification tables for SQL Server database
-- Agent 8: Real-time Notification System

CREATE TABLE tip_notifications (
    notification_id VARCHAR(36) NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    priority VARCHAR(20) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message VARCHAR(1000) NOT NULL,
    target_user_id VARCHAR(100) NOT NULL,
    record_id VARCHAR(100),
    record_type VARCHAR(50),
    created_timestamp DATETIME2 DEFAULT GETDATE() NOT NULL,
    requires_acknowledgment BIT DEFAULT 1 NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING' NOT NULL,
    acknowledged_timestamp DATETIME2,
    acknowledged_by VARCHAR(100),
    CONSTRAINT pk_tip_notifications PRIMARY KEY (notification_id),
    CONSTRAINT chk_notification_type CHECK (
        notification_type IN ('LOCK_CONFLICT', 'REFRESH_REQUIRED', 'CONCURRENT_EDITING', 
                             'RECORD_UPDATED', 'SAVE_CONFLICT', 'DATA_OVERWRITE_WARNING')
    ),
    CONSTRAINT chk_notification_priority CHECK (
        priority IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')
    ),
    CONSTRAINT chk_notification_status CHECK (
        status IN ('PENDING', 'DELIVERED', 'ACKNOWLEDGED', 'EXPIRED')
    )
);

CREATE INDEX idx_tip_notifications_user_status ON tip_notifications (target_user_id, status);
CREATE INDEX idx_tip_notifications_created ON tip_notifications (created_timestamp);
CREATE INDEX idx_tip_notifications_record ON tip_notifications (record_id, record_type);

-- Create table for notification settings per user
CREATE TABLE tip_notification_settings (
    user_id VARCHAR(100) NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    enabled BIT DEFAULT 1 NOT NULL,
    sound_enabled BIT DEFAULT 1 NOT NULL,
    popup_enabled BIT DEFAULT 1 NOT NULL,
    email_enabled BIT DEFAULT 0 NOT NULL,
    created_timestamp DATETIME2 DEFAULT GETDATE() NOT NULL,
    updated_timestamp DATETIME2 DEFAULT GETDATE() NOT NULL,
    CONSTRAINT pk_tip_notification_settings PRIMARY KEY (user_id, notification_type),
    CONSTRAINT chk_settings_notification_type CHECK (
        notification_type IN ('LOCK_CONFLICT', 'REFRESH_REQUIRED', 'CONCURRENT_EDITING', 
                             'RECORD_UPDATED', 'SAVE_CONFLICT', 'DATA_OVERWRITE_WARNING')
    )
);

-- Create record lock tracking table
CREATE TABLE tip_record_locks (
    record_id VARCHAR(100) NOT NULL,
    record_type VARCHAR(50) NOT NULL,
    locked_by_user_id VARCHAR(100) NOT NULL,
    locked_timestamp DATETIME2 DEFAULT GETDATE() NOT NULL,
    last_heartbeat DATETIME2 DEFAULT GETDATE() NOT NULL,
    session_id VARCHAR(100),
    CONSTRAINT pk_tip_record_locks PRIMARY KEY (record_id, record_type)
);

CREATE INDEX idx_tip_record_locks_user ON tip_record_locks (locked_by_user_id);
CREATE INDEX idx_tip_record_locks_heartbeat ON tip_record_locks (last_heartbeat);

-- Insert default notification settings for all notification types
INSERT INTO tip_notification_settings (user_id, notification_type, enabled, sound_enabled, popup_enabled, email_enabled)
VALUES 
    ('DEFAULT', 'LOCK_CONFLICT', 1, 1, 1, 0),
    ('DEFAULT', 'REFRESH_REQUIRED', 1, 1, 1, 0),
    ('DEFAULT', 'CONCURRENT_EDITING', 1, 1, 1, 0),
    ('DEFAULT', 'RECORD_UPDATED', 1, 1, 1, 0),
    ('DEFAULT', 'SAVE_CONFLICT', 1, 1, 1, 0),
    ('DEFAULT', 'DATA_OVERWRITE_WARNING', 1, 1, 1, 0);