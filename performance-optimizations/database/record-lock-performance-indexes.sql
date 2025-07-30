-- Record Lock Performance Optimization Indexes
-- These indexes are designed to optimize record lock operations for concurrent user access

-- Primary composite index for fast lock checking
-- This covers the most common query pattern: check if record is locked
CREATE INDEX IX_RECORD_LOCKS_MODULE_RECORD_BU_ACTIVE 
ON record_locks (module_name, record_id, business_unit, is_active)
WHERE is_active = 1;

-- Index for lock expiry cleanup operations
-- Optimizes the cleanup of expired locks
CREATE INDEX IX_RECORD_LOCKS_EXPIRY_ACTIVE 
ON record_locks (lock_expiry, is_active)
WHERE is_active = 1 AND lock_expiry IS NOT NULL;

-- Index for user-specific lock queries
-- Allows fast lookup of all locks held by a specific user
CREATE INDEX IX_RECORD_LOCKS_USER_ACTIVE 
ON record_locks (locked_by, is_active, date_locked)
WHERE is_active = 1;

-- Index for module-specific lock queries
-- Optimizes queries that need to find all locks in a specific module
CREATE INDEX IX_RECORD_LOCKS_MODULE_ACTIVE_DATE 
ON record_locks (module_name, is_active, date_locked)
WHERE is_active = 1;

-- Covering index for lock status queries
-- Includes all columns needed for lock status without table lookup
CREATE INDEX IX_RECORD_LOCKS_COVERING 
ON record_locks (module_name, record_id, business_unit, is_active)
INCLUDE (locked_by, locked_by_name, date_locked, lock_expiry);

-- Index for business unit queries
-- Optimizes queries filtered by business unit
CREATE INDEX IX_RECORD_LOCKS_BU_ACTIVE 
ON record_locks (business_unit, is_active, date_locked)
WHERE is_active = 1;

-- Partial index for recently created locks
-- Optimizes queries for locks created in the last 24 hours
CREATE INDEX IX_RECORD_LOCKS_RECENT 
ON record_locks (date_locked, module_name, record_id)
WHERE is_active = 1 AND date_locked >= DATEADD(DAY, -1, GETDATE());

-- Statistics update for better query plans
-- Ensures SQL Server has current statistics for optimization
UPDATE STATISTICS record_locks WITH FULLSCAN;