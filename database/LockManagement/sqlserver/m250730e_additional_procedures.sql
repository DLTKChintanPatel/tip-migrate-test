/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 2 - Database Schema Lock Management Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Create additional procedures for NC lock management (SQL Server)
 New Procedures: Version update, cleanup, lock info functions
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730e'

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
	--			Create Additional Lock Management Procedures
	-- ----------------------------------------------------------------------

    -- Procedure to update record version after successful save
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[UPDATE_NC_VERSION]') AND type in (N'P', N'PC'))
        DROP PROCEDURE [dbo].[UPDATE_NC_VERSION];

    EXEC('CREATE PROCEDURE [dbo].[UPDATE_NC_VERSION]
        @p_ncsn INT,
        @p_session_id NVARCHAR(128),
        @p_user_id NVARCHAR(50),
        @p_checksum NVARCHAR(64),
        @p_business_unit NVARCHAR(3),
        @p_new_version INT OUTPUT,
        @p_result INT OUTPUT,
        @p_message NVARCHAR(500) OUTPUT
    AS
    BEGIN
        SET NOCOUNT ON;
        DECLARE @current_version INT;
        
        BEGIN TRY
            BEGIN TRANSACTION;
            
            -- Mark previous versions as not current
            UPDATE NC_RECORD_VERSIONS 
            SET IS_CURRENT = ''N'' 
            WHERE NCSN = @p_ncsn AND IS_CURRENT = ''Y'';
            
            -- Get next version number
            SELECT @current_version = ISNULL(MAX(VERSION_NUMBER), 0) + 1
            FROM NC_RECORD_VERSIONS WHERE NCSN = @p_ncsn;
            
            -- Create new version record
            INSERT INTO NC_RECORD_VERSIONS (
                NCSN, VERSION_NUMBER, MODIFICATION_TIMESTAMP, MODIFIED_BY,
                SESSION_ID, RECORD_CHECKSUM, MODIFICATION_TYPE, BUSINESS_UNIT, IS_CURRENT
            ) VALUES (
                @p_ncsn, @current_version, GETDATE(), @p_user_id,
                @p_session_id, @p_checksum, ''UPDATE'', @p_business_unit, ''Y''
            );
            
            COMMIT TRANSACTION;
            
            SET @p_new_version = @current_version;
            SET @p_result = 1; -- Success
            SET @p_message = ''Version updated to '' + CAST(@current_version AS NVARCHAR(10));
        END TRY
        BEGIN CATCH
            IF @@TRANCOUNT > 0
                ROLLBACK TRANSACTION;
            SET @p_result = -1; -- Error
            SET @p_message = ''Error updating version: '' + ERROR_MESSAGE();
        END CATCH
    END');

    PRINT 'Created UPDATE_NC_VERSION procedure';

    -- Procedure to cleanup expired locks
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[CLEANUP_EXPIRED_NC_LOCKS]') AND type in (N'P', N'PC'))
        DROP PROCEDURE [dbo].[CLEANUP_EXPIRED_NC_LOCKS];

    EXEC('CREATE PROCEDURE [dbo].[CLEANUP_EXPIRED_NC_LOCKS]
        @p_cleaned_count INT OUTPUT
    AS
    BEGIN
        SET NOCOUNT ON;
        DECLARE @lock_id BIGINT, @ncsn INT, @session_id NVARCHAR(128), @user_id NVARCHAR(50);
        DECLARE @lock_type NVARCHAR(10), @business_unit NVARCHAR(3), @lock_start DATETIME2;
        DECLARE @duration_ms BIGINT;
        
        SET @p_cleaned_count = 0;
        
        DECLARE expired_locks CURSOR FOR
            SELECT LOCK_ID, NCSN, SESSION_ID, USER_ID, LOCK_TYPE, BUSINESS_UNIT, LOCK_TIMESTAMP
            FROM NC_RECORD_LOCKS
            WHERE LOCK_STATUS = ''ACTIVE'' AND EXPIRY_TIME < GETDATE();
        
        BEGIN TRY
            OPEN expired_locks;
            FETCH NEXT FROM expired_locks INTO @lock_id, @ncsn, @session_id, @user_id, @lock_type, @business_unit, @lock_start;
            
            WHILE @@FETCH_STATUS = 0
            BEGIN
                -- Calculate duration
                SET @duration_ms = DATEDIFF(MILLISECOND, @lock_start, GETDATE());
                
                -- Update lock status to expired
                UPDATE NC_RECORD_LOCKS 
                SET LOCK_STATUS = ''EXPIRED'',
                    LAST_ACTIVITY = GETDATE()
                WHERE LOCK_ID = @lock_id;
                
                -- Log timeout in history
                INSERT INTO NC_LOCK_HISTORY (
                    NCSN, LOCK_TYPE, ACTION_TYPE, SESSION_ID, USER_ID,
                    ACTION_TIMESTAMP, LOCK_DURATION_MS, BUSINESS_UNIT, SUCCESS_FLAG
                ) VALUES (
                    @ncsn, @lock_type, ''TIMEOUT'', @session_id, @user_id, 
                    GETDATE(), @duration_ms, @business_unit, ''Y''
                );
                
                SET @p_cleaned_count = @p_cleaned_count + 1;
                FETCH NEXT FROM expired_locks INTO @lock_id, @ncsn, @session_id, @user_id, @lock_type, @business_unit, @lock_start;
            END
            
            CLOSE expired_locks;
            DEALLOCATE expired_locks;
        END TRY
        BEGIN CATCH
            IF CURSOR_STATUS(''global'', ''expired_locks'') >= -1
            BEGIN
                CLOSE expired_locks;
                DEALLOCATE expired_locks;
            END
            SET @p_cleaned_count = -1; -- Error indicator
        END CATCH
    END');

    PRINT 'Created CLEANUP_EXPIRED_NC_LOCKS procedure';

    -- Function to get lock information for a record
    IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[GET_NC_LOCK_INFO]') AND type in (N'FN', N'IF', N'TF', N'FS', N'FT'))
        DROP FUNCTION [dbo].[GET_NC_LOCK_INFO];

    EXEC('CREATE FUNCTION [dbo].[GET_NC_LOCK_INFO](@p_ncsn INT)
    RETURNS NVARCHAR(1000)
    AS
    BEGIN
        DECLARE @result NVARCHAR(1000);
        DECLARE @lock_type NVARCHAR(10), @user_id NVARCHAR(50);
        DECLARE @lock_time DATETIME2, @expiry_time DATETIME2;
        DECLARE @count INT;
        
        SELECT @count = COUNT(*), 
               @lock_type = MAX(LOCK_TYPE), 
               @user_id = MAX(USER_ID),
               @lock_time = MAX(LOCK_TIMESTAMP), 
               @expiry_time = MAX(EXPIRY_TIME)
        FROM NC_RECORD_LOCKS
        WHERE NCSN = @p_ncsn AND LOCK_STATUS = ''ACTIVE'';
        
        IF @count = 0
            SET @result = ''UNLOCKED'';
        ELSE
            SET @result = ''LOCKED|'' + @lock_type + ''|'' + @user_id + ''|'' + 
                         CONVERT(NVARCHAR(19), @lock_time, 120) + ''|'' +
                         CONVERT(NVARCHAR(19), @expiry_time, 120);
        
        RETURN @result;
    END');

    PRINT 'Created GET_NC_LOCK_INFO function';

end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250730e'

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