/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create conflict detection and cleanup procedures for NC locks (SQL Server)
 New Procedures: Version conflict detection, lock cleanup, timeout management
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '8.0.0';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Create Conflict Detection and Cleanup Procedures
	-- ----------------------------------------------------------------------

    -- Procedure to release a lock
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[RELEASE_NC_LOCK]') AND type in (N'P', N'PC'))
        DROP PROCEDURE [dbo].[RELEASE_NC_LOCK];

    EXEC('CREATE PROCEDURE [dbo].[RELEASE_NC_LOCK] 
        @p_ncsn INT,
        @p_session_id NVARCHAR(128),
        @p_user_id NVARCHAR(50),
        @p_result INT OUTPUT,
        @p_message NVARCHAR(500) OUTPUT
    AS
    BEGIN
        SET NOCOUNT ON;
        DECLARE @lock_count INT;
        DECLARE @lock_start DATETIME2;
        DECLARE @duration_ms BIGINT;
        
        BEGIN TRY
            -- Check if lock exists and belongs to this session
            SELECT @lock_count = COUNT(*), @lock_start = MAX(LOCK_TIMESTAMP)
            FROM NC_RECORD_LOCKS
            WHERE NCSN = @p_ncsn AND SESSION_ID = @p_session_id AND LOCK_STATUS = ''ACTIVE'';
            
            IF @lock_count > 0
            BEGIN
                -- Calculate lock duration in milliseconds
                SET @duration_ms = DATEDIFF(MILLISECOND, @lock_start, GETDATE());
                
                -- Release the lock
                UPDATE NC_RECORD_LOCKS 
                SET LOCK_STATUS = ''RELEASED'',
                    LAST_ACTIVITY = GETDATE()
                WHERE NCSN = @p_ncsn AND SESSION_ID = @p_session_id AND LOCK_STATUS = ''ACTIVE'';
                
                -- Log history
                INSERT INTO NC_LOCK_HISTORY (
                    NCSN, LOCK_TYPE, ACTION_TYPE, SESSION_ID, USER_ID,
                    ACTION_TIMESTAMP, LOCK_DURATION_MS, BUSINESS_UNIT, SUCCESS_FLAG
                ) VALUES (
                    @p_ncsn, ''WRITE'', ''RELEASE'', @p_session_id, @p_user_id,
                    GETDATE(), @duration_ms, ''PRD'', ''Y''
                );
                
                SET @p_result = 1; -- Success
                SET @p_message = ''Lock released successfully'';
            END
            ELSE
            BEGIN
                SET @p_result = 0; -- No lock to release
                SET @p_message = ''No active lock found for this session'';
            END
        END TRY
        BEGIN CATCH
            SET @p_result = -1; -- Error
            SET @p_message = ''Error releasing lock: '' + ERROR_MESSAGE();
        END CATCH
    END');

    PRINT 'Created RELEASE_NC_LOCK procedure';

    -- Procedure to check for version conflicts before saving
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[CHECK_NC_VERSION_CONFLICT]') AND type in (N'P', N'PC'))
        DROP PROCEDURE [dbo].[CHECK_NC_VERSION_CONFLICT];

    EXEC('CREATE PROCEDURE [dbo].[CHECK_NC_VERSION_CONFLICT]
        @p_ncsn INT,
        @p_expected_version INT,
        @p_session_id NVARCHAR(128),
        @p_result INT OUTPUT,
        @p_current_version INT OUTPUT,
        @p_message NVARCHAR(500) OUTPUT
    AS
    BEGIN
        SET NOCOUNT ON;
        DECLARE @actual_version INT;
        DECLARE @lock_exists INT;
        
        BEGIN TRY
            -- Get current version
            SELECT @actual_version = ISNULL(MAX(VERSION_NUMBER), 0)
            FROM NC_RECORD_VERSIONS 
            WHERE NCSN = @p_ncsn AND IS_CURRENT = ''Y'';
            
            SET @p_current_version = @actual_version;
            
            -- Check if version matches expectation
            IF @actual_version = @p_expected_version
            BEGIN
                -- Check if we have an active lock
                SELECT @lock_exists = COUNT(*)
                FROM NC_RECORD_LOCKS
                WHERE NCSN = @p_ncsn AND SESSION_ID = @p_session_id AND LOCK_STATUS = ''ACTIVE'';
                
                IF @lock_exists > 0
                BEGIN
                    SET @p_result = 1; -- No conflict, can proceed
                    SET @p_message = ''Version check passed, no conflicts detected'';
                END
                ELSE
                BEGIN
                    SET @p_result = 0; -- No lock held
                    SET @p_message = ''No active lock held for this record'';
                END
            END
            ELSE
            BEGIN
                SET @p_result = -1; -- Version conflict detected
                SET @p_message = ''Version conflict: expected '' + CAST(@p_expected_version AS NVARCHAR(10)) + 
                                '', actual '' + CAST(@actual_version AS NVARCHAR(10)) + 
                                ''. Record was modified by another user.'';
            END
        END TRY
        BEGIN CATCH
            SET @p_result = -2; -- Error
            SET @p_message = ''Error checking version: '' + ERROR_MESSAGE();
        END CATCH
    END');

    PRINT 'Created CHECK_NC_VERSION_CONFLICT procedure';

end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '8.0.0';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go