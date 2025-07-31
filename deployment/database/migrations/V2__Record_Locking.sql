-- Record locking system for WebSocket coordination
CREATE TABLE tipqa.record_locks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    record_type VARCHAR(100) NOT NULL,
    record_id VARCHAR(255) NOT NULL,
    user_id UUID REFERENCES tipqa.users(id) ON DELETE CASCADE,
    session_id VARCHAR(255) NOT NULL,
    server_id VARCHAR(100) NOT NULL,
    locked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for record locking performance
CREATE INDEX idx_record_locks_record ON tipqa.record_locks(record_type, record_id);
CREATE INDEX idx_record_locks_user ON tipqa.record_locks(user_id);
CREATE INDEX idx_record_locks_session ON tipqa.record_locks(session_id);
CREATE INDEX idx_record_locks_server ON tipqa.record_locks(server_id);
CREATE INDEX idx_record_locks_expires ON tipqa.record_locks(expires_at);

-- Unique constraint to prevent duplicate active locks
CREATE UNIQUE INDEX idx_record_locks_unique ON tipqa.record_locks(record_type, record_id) 
WHERE expires_at > CURRENT_TIMESTAMP;

-- Function to clean expired locks
CREATE OR REPLACE FUNCTION tipqa.clean_expired_locks()
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM tipqa.record_locks WHERE expires_at <= CURRENT_TIMESTAMP;
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;