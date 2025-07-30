/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create stored procedures for atomic lock acquisition and release operations
*/

-- Procedure to acquire a lock on an NC record
-- Returns: 0 = Success, 1 = Already locked by another user, 2 = Error
GO
CREATE OR ALTER PROCEDURE ACQUIRE_NC_LOCK
    @nc_id          INT,
    @user_id        VARCHAR(50),
    @session_id     VARCHAR(100),
    @lock_type      VARCHAR(20) = 'EDIT',
    @result         INT OUTPUT,
    @existing_user  VARCHAR(50) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @existing_user_temp VARCHAR(50);
    DECLARE @existing_session VARCHAR(100);
    DECLARE @nc_count INT;
    
    -- Initialize output parameters
    SET @result = 0;
    SET @existing_user = NULL;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Check if the NC record is already locked
        SELECT @existing_user_temp = USER_ID, @existing_session = SESSION_ID
        FROM NC_LOCKS WITH (UPDLOCK)
        WHERE NC_ID = @nc_id;
        
        IF @existing_user_temp IS NOT NULL
        BEGIN
            -- If same user and session, update the activity timestamp
            IF @existing_user_temp = @user_id AND @existing_session = @session_id
            BEGIN
                UPDATE NC_LOCKS 
                SET LAST_ACTIVITY = GETUTCDATE(),
                    LOCK_TYPE = @lock_type
                WHERE NC_ID = @nc_id;
                
                SET @result = 0; -- Success - lock refreshed
                COMMIT TRANSACTION;
                RETURN;
            END
            ELSE
            BEGIN
                -- Already locked by different user/session
                SET @result = 1;
                SET @existing_user = @existing_user_temp;
                COMMIT TRANSACTION;
                RETURN;
            END
        END
        
        -- Verify NC record exists before creating lock
        SELECT @nc_count = COUNT(1) FROM NONCONFORM WHERE NCSN = @nc_id;
        IF @nc_count = 0
        BEGIN
            SET @result = 2; -- Error - NC record not found
            COMMIT TRANSACTION;
            RETURN;
        END
        
        -- Create new lock
        INSERT INTO NC_LOCKS (
            NC_ID,
            USER_ID,
            SESSION_ID,
            LOCK_TIMESTAMP,
            LAST_ACTIVITY,
            LOCK_TYPE
        ) VALUES (
            @nc_id,
            @user_id,
            @session_id,
            GETUTCDATE(),
            GETUTCDATE(),
            @lock_type
        );
        
        SET @result = 0; -- Success
        COMMIT TRANSACTION;
        
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        
        -- Check if it was a duplicate key error (race condition)
        IF ERROR_NUMBER() = 2627 -- Unique constraint violation
        BEGIN
            -- Try to get the existing lock info
            SELECT @existing_user = USER_ID 
            FROM NC_LOCKS 
            WHERE NC_ID = @nc_id;
            
            IF @existing_user IS NOT NULL
                SET @result = 1;
            ELSE
                SET @result = 2; -- Unexpected error
        END
        ELSE
        BEGIN
            SET @result = 2; -- General error
        END
    END CATCH
END
GO

-- Procedure to release a lock on an NC record
-- Returns: 0 = Success, 1 = Not locked or not owner, 2 = Error
CREATE OR ALTER PROCEDURE RELEASE_NC_LOCK
    @nc_id      INT,
    @user_id    VARCHAR(50),
    @session_id VARCHAR(100),
    @result     INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @existing_user VARCHAR(50);
    DECLARE @existing_session VARCHAR(100);
    DECLARE @rows_affected INT;
    
    SET @result = 0;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Check if lock exists and belongs to the requesting user/session
        SELECT @existing_user = USER_ID, @existing_session = SESSION_ID
        FROM NC_LOCKS WITH (UPDLOCK)
        WHERE NC_ID = @nc_id;
        
        IF @existing_user IS NOT NULL
        BEGIN
            -- Verify ownership
            IF @existing_user = @user_id AND @existing_session = @session_id
            BEGIN
                -- Delete the lock
                DELETE FROM NC_LOCKS 
                WHERE NC_ID = @nc_id 
                AND USER_ID = @user_id 
                AND SESSION_ID = @session_id;
                
                SET @rows_affected = @@ROWCOUNT;
                
                IF @rows_affected > 0
                    SET @result = 0; -- Success
                ELSE
                    SET @result = 1; -- Not found or not owner
            END
            ELSE
            BEGIN
                -- Lock exists but not owned by requesting user
                SET @result = 1;
            END
        END
        ELSE
        BEGIN
            -- No lock exists
            SET @result = 1;
        END
        
        COMMIT TRANSACTION;
        
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        SET @result = 2; -- General error
    END CATCH
END
GO

-- Procedure to check lock status
-- Returns lock information if exists
CREATE OR ALTER PROCEDURE CHECK_NC_LOCK
    @nc_id          INT,
    @is_locked      BIT OUTPUT,
    @lock_user      VARCHAR(50) OUTPUT,
    @lock_session   VARCHAR(100) OUTPUT,
    @lock_type      VARCHAR(20) OUTPUT,
    @lock_time      DATETIME2 OUTPUT,
    @last_activity  DATETIME2 OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Initialize output parameters
    SET @is_locked = 0;
    SET @lock_user = NULL;
    SET @lock_session = NULL;
    SET @lock_type = NULL;
    SET @lock_time = NULL;
    SET @last_activity = NULL;
    
    BEGIN TRY
        SELECT 
            @lock_user = USER_ID,
            @lock_session = SESSION_ID,
            @lock_type = LOCK_TYPE,
            @lock_time = LOCK_TIMESTAMP,
            @last_activity = LAST_ACTIVITY
        FROM NC_LOCKS 
        WHERE NC_ID = @nc_id;
        
        IF @lock_user IS NOT NULL
            SET @is_locked = 1;
        
    END TRY
    BEGIN CATCH
        -- Return not locked on error
        SET @is_locked = 0;
    END CATCH
END
GO

-- Procedure to clean up expired locks
-- Should be called periodically to remove stale locks
CREATE OR ALTER PROCEDURE CLEANUP_EXPIRED_LOCKS
    @timeout_minutes    INT = 30,
    @locks_cleaned      INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @cutoff_time DATETIME2;
    
    -- Calculate cutoff time
    SET @cutoff_time = DATEADD(MINUTE, -@timeout_minutes, GETUTCDATE());
    
    BEGIN TRY
        -- Delete expired locks
        DELETE FROM NC_LOCKS 
        WHERE LAST_ACTIVITY < @cutoff_time;
        
        SET @locks_cleaned = @@ROWCOUNT;
        
    END TRY
    BEGIN CATCH
        SET @locks_cleaned = 0;
    END CATCH
END
GO

-- Procedure to force release all locks for a specific user session
-- Useful when a user session ends unexpectedly
CREATE OR ALTER PROCEDURE RELEASE_SESSION_LOCKS
    @user_id        VARCHAR(50),
    @session_id     VARCHAR(100),
    @locks_released INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    BEGIN TRY
        DELETE FROM NC_LOCKS 
        WHERE USER_ID = @user_id 
        AND SESSION_ID = @session_id;
        
        SET @locks_released = @@ROWCOUNT;
        
    END TRY
    BEGIN CATCH
        SET @locks_released = 0;
    END CATCH
END
GO