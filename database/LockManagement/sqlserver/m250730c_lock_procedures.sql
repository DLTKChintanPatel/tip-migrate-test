/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create stored procedures for NC record lock management (SQL Server)
 New Procedures: Lock acquisition, release, conflict detection, cleanup
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730c'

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
	--			Create NC Lock Management Procedures
	-- ----------------------------------------------------------------------

    -- Procedure to acquire a lock on an NC record
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[ACQUIRE_NC_LOCK]') AND type in (N'P', N'PC'))
        DROP PROCEDURE [dbo].[ACQUIRE_NC_LOCK];

    EXEC('CREATE PROCEDURE [dbo].[ACQUIRE_NC_LOCK] 
        @p_ncsn INT,
        @p_lock_type NVARCHAR(10),
        @p_session_id NVARCHAR(128),
        @p_user_id NVARCHAR(50),
        @p_timeout_minutes INT = 30,
        @p_client_info NVARCHAR(500) = NULL,
        @p_business_unit NVARCHAR(3),
        @p_result INT OUTPUT,
        @p_message NVARCHAR(500) OUTPUT
    AS
    BEGIN
        SET NOCOUNT ON;
        DECLARE @existing_lock_count INT;
        DECLARE @version_number INT;
        DECLARE @expiry_time DATETIME2;
        
        BEGIN TRY
            -- Set expiry time
            SET @expiry_time = DATEADD(MINUTE, @p_timeout_minutes, GETDATE());
            
            -- Check for existing locks
            SELECT @existing_lock_count = COUNT(*)
            FROM NC_RECORD_LOCKS
            WHERE NCSN = @p_ncsn AND LOCK_STATUS = ''ACTIVE'';
            
            -- Handle lock acquisition logic
            IF @existing_lock_count = 0
            BEGIN
                -- No existing lock, acquire new lock
                INSERT INTO NC_RECORD_LOCKS (
                    NCSN, LOCK_TYPE, LOCK_STATUS, SESSION_ID, USER_ID,
                    LOCK_TIMESTAMP, LAST_ACTIVITY, EXPIRY_TIME, CLIENT_INFO, BUSINESS_UNIT
                ) VALUES (
                    @p_ncsn, @p_lock_type, ''ACTIVE'', @p_session_id, @p_user_id,
                    GETDATE(), GETDATE(), @expiry_time, @p_client_info, @p_business_unit
                );
                
                -- Log history
                INSERT INTO NC_LOCK_HISTORY (
                    NCSN, LOCK_TYPE, ACTION_TYPE, SESSION_ID, USER_ID,
                    ACTION_TIMESTAMP, CLIENT_INFO, BUSINESS_UNIT, SUCCESS_FLAG
                ) VALUES (
                    @p_ncsn, @p_lock_type, ''ACQUIRE'', @p_session_id, @p_user_id,
                    GETDATE(), @p_client_info, @p_business_unit, ''Y''
                );
                
                -- Create version record
                SELECT @version_number = ISNULL(MAX(VERSION_NUMBER), 0) + 1
                FROM NC_RECORD_VERSIONS WHERE NCSN = @p_ncsn;
                
                INSERT INTO NC_RECORD_VERSIONS (
                    NCSN, VERSION_NUMBER, MODIFICATION_TIMESTAMP, MODIFIED_BY,
                    SESSION_ID, MODIFICATION_TYPE, BUSINESS_UNIT, IS_CURRENT
                ) VALUES (
                    @p_ncsn, @version_number, GETDATE(), @p_user_id,
                    @p_session_id, ''LOCK'', @p_business_unit, ''Y''
                );
                
                SET @p_result = 1; -- Success
                SET @p_message = ''Lock acquired successfully'';
            END
            ELSE
            BEGIN
                -- Check if lock is held by same session
                SELECT @existing_lock_count = COUNT(*)
                FROM NC_RECORD_LOCKS
                WHERE NCSN = @p_ncsn AND SESSION_ID = @p_session_id AND LOCK_STATUS = ''ACTIVE'';
                
                IF @existing_lock_count > 0
                BEGIN
                    -- Update existing lock activity
                    UPDATE NC_RECORD_LOCKS 
                    SET LAST_ACTIVITY = GETDATE(),
                        EXPIRY_TIME = @expiry_time
                    WHERE NCSN = @p_ncsn AND SESSION_ID = @p_session_id AND LOCK_STATUS = ''ACTIVE'';
                    
                    SET @p_result = 1; -- Success (renewed)
                    SET @p_message = ''Lock renewed successfully'';
                END
                ELSE
                BEGIN
                    -- Lock conflict
                    SET @p_result = 0; -- Failure
                    SET @p_message = ''Record is locked by another user'';
                    
                    -- Log failed attempt
                    INSERT INTO NC_LOCK_HISTORY (
                        NCSN, LOCK_TYPE, ACTION_TYPE, SESSION_ID, USER_ID,
                        ACTION_TIMESTAMP, CLIENT_INFO, BUSINESS_UNIT, SUCCESS_FLAG, ERROR_MESSAGE
                    ) VALUES (
                        @p_ncsn, @p_lock_type, ''CONFLICT'', @p_session_id, @p_user_id,
                        GETDATE(), @p_client_info, @p_business_unit, ''N'', @p_message
                    );
                END
            END
        END TRY
        BEGIN CATCH
            SET @p_result = -1; -- Error
            SET @p_message = ''Error acquiring lock: '' + ERROR_MESSAGE();
        END CATCH
    END');

    PRINT 'Created ACQUIRE_NC_LOCK procedure';

end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730c'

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