-- Create notification tables for Oracle database
-- Agent 8: Real-time Notification System

CREATE TABLE tip_notifications (
    notification_id VARCHAR2(36) NOT NULL,
    notification_type VARCHAR2(50) NOT NULL,
    priority VARCHAR2(20) NOT NULL,
    title VARCHAR2(255) NOT NULL,
    message VARCHAR2(1000) NOT NULL,
    target_user_id VARCHAR2(100) NOT NULL,
    record_id VARCHAR2(100),
    record_type VARCHAR2(50),
    created_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    requires_acknowledgment NUMBER(1) DEFAULT 1 NOT NULL,
    status VARCHAR2(20) DEFAULT 'PENDING' NOT NULL,
    acknowledged_timestamp TIMESTAMP,
    acknowledged_by VARCHAR2(100),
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
    ),
    CONSTRAINT chk_requires_acknowledgment CHECK (
        requires_acknowledgment IN (0, 1)
    )
);

CREATE INDEX idx_tip_notifications_user_status ON tip_notifications (target_user_id, status);
CREATE INDEX idx_tip_notifications_created ON tip_notifications (created_timestamp);
CREATE INDEX idx_tip_notifications_record ON tip_notifications (record_id, record_type);

-- Create table for notification settings per user
CREATE TABLE tip_notification_settings (
    user_id VARCHAR2(100) NOT NULL,
    notification_type VARCHAR2(50) NOT NULL,
    enabled NUMBER(1) DEFAULT 1 NOT NULL,
    sound_enabled NUMBER(1) DEFAULT 1 NOT NULL,
    popup_enabled NUMBER(1) DEFAULT 1 NOT NULL,
    email_enabled NUMBER(1) DEFAULT 0 NOT NULL,
    created_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_tip_notification_settings PRIMARY KEY (user_id, notification_type),
    CONSTRAINT chk_settings_notification_type CHECK (
        notification_type IN ('LOCK_CONFLICT', 'REFRESH_REQUIRED', 'CONCURRENT_EDITING', 
                             'RECORD_UPDATED', 'SAVE_CONFLICT', 'DATA_OVERWRITE_WARNING')
    ),
    CONSTRAINT chk_settings_enabled CHECK (enabled IN (0, 1)),
    CONSTRAINT chk_settings_sound_enabled CHECK (sound_enabled IN (0, 1)),
    CONSTRAINT chk_settings_popup_enabled CHECK (popup_enabled IN (0, 1)),
    CONSTRAINT chk_settings_email_enabled CHECK (email_enabled IN (0, 1))
);

-- Create record lock tracking table
CREATE TABLE tip_record_locks (
    record_id VARCHAR2(100) NOT NULL,
    record_type VARCHAR2(50) NOT NULL,
    locked_by_user_id VARCHAR2(100) NOT NULL,
    locked_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    last_heartbeat TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    session_id VARCHAR2(100),
    CONSTRAINT pk_tip_record_locks PRIMARY KEY (record_id, record_type)
);

CREATE INDEX idx_tip_record_locks_user ON tip_record_locks (locked_by_user_id);
CREATE INDEX idx_tip_record_locks_heartbeat ON tip_record_locks (last_heartbeat);

-- Create sequence for notification cleanup job tracking
CREATE SEQUENCE tip_notification_cleanup_seq
    START WITH 1
    INCREMENT BY 1
    NOCACHE;

-- Insert default notification settings for all notification types
INSERT INTO tip_notification_settings (user_id, notification_type, enabled, sound_enabled, popup_enabled, email_enabled)
SELECT 'DEFAULT', notification_type, 1, 1, 1, 0 FROM (
    SELECT 'LOCK_CONFLICT' as notification_type FROM dual
    UNION SELECT 'REFRESH_REQUIRED' as notification_type FROM dual
    UNION SELECT 'CONCURRENT_EDITING' as notification_type FROM dual
    UNION SELECT 'RECORD_UPDATED' as notification_type FROM dual
    UNION SELECT 'SAVE_CONFLICT' as notification_type FROM dual
    UNION SELECT 'DATA_OVERWRITE_WARNING' as notification_type FROM dual
);

COMMIT;