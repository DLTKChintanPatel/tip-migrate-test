/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create indexes for NC_LOCKS table for optimal query performance
*/

-- Index for fast lookup by NC_ID (most common query pattern)
-- This index supports the primary use case: checking if a specific NC is locked
CREATE INDEX IDX_NC_LOCKS_NC_ID ON NC_LOCKS (NC_ID);

-- Index for fast lookup by USER_ID (for finding all locks held by a user)
-- Useful for session cleanup and administrative queries
CREATE INDEX IDX_NC_LOCKS_USER_ID ON NC_LOCKS (USER_ID);

-- Index for fast lookup by SESSION_ID (for session-based cleanup)
-- Critical for cleaning up locks when a user session ends
CREATE INDEX IDX_NC_LOCKS_SESSION_ID ON NC_LOCKS (SESSION_ID);

-- Composite index for timeout cleanup queries
-- Optimizes queries that need to find expired locks based on LAST_ACTIVITY
CREATE INDEX IDX_NC_LOCKS_TIMEOUT ON NC_LOCKS (LAST_ACTIVITY, LOCK_TYPE);

-- Composite index for user session queries
-- Optimizes queries that combine user and session for lock validation
CREATE INDEX IDX_NC_LOCKS_USER_SESSION ON NC_LOCKS (USER_ID, SESSION_ID);

-- Index for lock type queries (administrative and reporting)
-- Useful for monitoring different types of locks in the system
CREATE INDEX IDX_NC_LOCKS_TYPE ON NC_LOCKS (LOCK_TYPE, LOCK_TIMESTAMP);

-- Composite index for comprehensive lock queries
-- Supports complex queries that filter by multiple criteria
CREATE INDEX IDX_NC_LOCKS_COMPREHENSIVE ON NC_LOCKS (NC_ID, USER_ID, LOCK_TYPE, LAST_ACTIVITY);