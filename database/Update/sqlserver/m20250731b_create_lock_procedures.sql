/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 1 - Database Schema Foundation Agent
       date: 07/31/2025
   versions: 10.0.0
      issue: 2224393
       desc: Create stored procedures for atomic lock operations
New Procedures: GET_NEXT_LOCK_ID, ACQUIRE_RECORD_LOCK, RELEASE_RECORD_LOCK,
                CHECK_RECORD_LOCK, CLEANUP_EXPIRED_LOCKS, FORCE_RELEASE_USER_LOCKS
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm20250731b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Create lock management procedures
	-- ----------------------------------------------------------------------
	
	-- Function to get next LOCK_ID from Z_GLOBAL_ID
	IF OBJECT_ID('GET_NEXT_LOCK_ID', 'FN') IS NOT NULL
		DROP FUNCTION GET_NEXT_LOCK_ID
	
	PRINT 'Creating GET_NEXT_LOCK_ID function...'
	EXEC('
	CREATE FUNCTION GET_NEXT_LOCK_ID()
	RETURNS NUMERIC(10,0)
	AS
	BEGIN
		DECLARE @next_id NUMERIC(10,0)
		
		UPDATE Z_GLOBAL_ID 
		SET NEXT_ID = NEXT_ID + 1 
		WHERE NAME = ''LOCK_RECORDS_ID''
		
		SELECT @next_id = NEXT_ID 
		FROM Z_GLOBAL_ID 
		WHERE NAME = ''LOCK_RECORDS_ID''
		
		RETURN @next_id
	END
	')
	
	-- Procedure to acquire a record lock
	IF OBJECT_ID('ACQUIRE_RECORD_LOCK', 'P') IS NOT NULL
		DROP PROCEDURE ACQUIRE_RECORD_LOCK
	
	PRINT 'Creating ACQUIRE_RECORD_LOCK procedure...'
	EXEC('
	CREATE PROCEDURE ACQUIRE_RECORD_LOCK (
		@p_record_id NVARCHAR(50),
		@p_record_type NVARCHAR(10),
		@p_user_id NVARCHAR(50),
		@p_session_id NVARCHAR(100),
		@p_lock_type NVARCHAR(10) = ''EDIT'',
		@p_timeout_minutes INT = 30,
		@p_host_name NVARCHAR(100) = NULL,
		@p_client_ip NVARCHAR(45) = NULL,
		@p_browser_info NVARCHAR(500) = NULL,
		@p_result INT OUTPUT,
		@p_message NVARCHAR(500) OUTPUT,
		@p_lock_owner NVARCHAR(50) OUTPUT
	)
	AS
	BEGIN
		DECLARE @v_existing_count INT
		DECLARE @v_existing_user NVARCHAR(50)
		DECLARE @v_existing_session NVARCHAR(100)
		DECLARE @v_existing_expiry DATETIME
		DECLARE @v_lock_id NUMERIC(10,0)
		DECLARE @v_expiry_time DATETIME
		
		SET NOCOUNT ON
		
		-- Set default result to failure
		SET @p_result = 0
		SET @p_message = ''''
		SET @p_lock_owner = ''''
		
		-- Calculate expiry time
		SET @v_expiry_time = DATEADD(MINUTE, @p_timeout_minutes, GETDATE())
		
		BEGIN TRANSACTION
		
		BEGIN TRY
			-- Clean up expired locks first
			DELETE FROM LOCK_RECORDS WHERE EXPIRY_TIME < GETDATE()
			
			-- Check if record is already locked
			SELECT @v_existing_count = COUNT(*),
				   @v_existing_user = MAX(USER_ID),
				   @v_existing_session = MAX(SESSION_ID),
				   @v_existing_expiry = MAX(EXPIRY_TIME)
			FROM LOCK_RECORDS 
			WHERE RECORD_ID = @p_record_id 
			  AND RECORD_TYPE = @p_record_type
			
			IF @v_existing_count > 0
			BEGIN
				-- Record is already locked
				IF @v_existing_user = @p_user_id AND @v_existing_session = @p_session_id
				BEGIN
					-- Same user and session - extend the lock
					UPDATE LOCK_RECORDS 
					SET EXPIRY_TIME = @v_expiry_time,
						LOCK_TIMESTAMP = GETDATE(),
						MODIFIED_DATE = GETDATE(),
						HOST_NAME = ISNULL(@p_host_name, HOST_NAME),
						CLIENT_IP = ISNULL(@p_client_ip, CLIENT_IP),
						BROWSER_INFO = ISNULL(@p_browser_info, BROWSER_INFO)
					WHERE RECORD_ID = @p_record_id 
					  AND RECORD_TYPE = @p_record_type
					
					SET @p_result = 1
					SET @p_message = ''Lock extended successfully''
					SET @p_lock_owner = @p_user_id
				END
				ELSE
				BEGIN
					-- Different user has the lock
					SET @p_result = 0
					SET @p_message = ''Record is locked by another user until '' + CONVERT(VARCHAR(20), @v_existing_expiry, 120)
					SET @p_lock_owner = @v_existing_user
				END
			END
			ELSE
			BEGIN
				-- Record is not locked - acquire new lock
				SET @v_lock_id = dbo.GET_NEXT_LOCK_ID()
				
				INSERT INTO LOCK_RECORDS (
					LOCK_ID, RECORD_ID, RECORD_TYPE, USER_ID, SESSION_ID,
					LOCK_TIMESTAMP, LOCK_TYPE, EXPIRY_TIME, HOST_NAME, CLIENT_IP,
					BROWSER_INFO, CREATED_DATE, MODIFIED_DATE, WHO_MODIFIED
				) VALUES (
					@v_lock_id, @p_record_id, @p_record_type, @p_user_id, @p_session_id,
					GETDATE(), @p_lock_type, @v_expiry_time, @p_host_name, @p_client_ip,
					@p_browser_info, GETDATE(), GETDATE(), @p_user_id
				)
				
				SET @p_result = 1
				SET @p_message = ''Lock acquired successfully until '' + CONVERT(VARCHAR(20), @v_expiry_time, 120)
				SET @p_lock_owner = @p_user_id
			END
			
			COMMIT TRANSACTION
		END TRY
		BEGIN CATCH
			ROLLBACK TRANSACTION
			SET @p_result = 0
			SET @p_message = ''Error acquiring lock: '' + ERROR_MESSAGE()
			SET @p_lock_owner = ''''
		END CATCH
	END
	')
	
	-- Procedure to release a record lock
	IF OBJECT_ID('RELEASE_RECORD_LOCK', 'P') IS NOT NULL
		DROP PROCEDURE RELEASE_RECORD_LOCK
	
	PRINT 'Creating RELEASE_RECORD_LOCK procedure...'
	EXEC('
	CREATE PROCEDURE RELEASE_RECORD_LOCK (
		@p_record_id NVARCHAR(50),
		@p_record_type NVARCHAR(10),
		@p_user_id NVARCHAR(50),
		@p_session_id NVARCHAR(100),
		@p_result INT OUTPUT,
		@p_message NVARCHAR(500) OUTPUT
	)
	AS
	BEGIN
		DECLARE @v_existing_count INT
		DECLARE @v_existing_user NVARCHAR(50)
		DECLARE @v_existing_session NVARCHAR(100)
		
		SET NOCOUNT ON
		
		-- Set default result to failure
		SET @p_result = 0
		SET @p_message = ''''
		
		BEGIN TRANSACTION
		
		BEGIN TRY
			-- Check if record is locked by this user/session
			SELECT @v_existing_count = COUNT(*),
				   @v_existing_user = MAX(USER_ID),
				   @v_existing_session = MAX(SESSION_ID)
			FROM LOCK_RECORDS 
			WHERE RECORD_ID = @p_record_id 
			  AND RECORD_TYPE = @p_record_type
			
			IF @v_existing_count = 0
			BEGIN
				-- No lock exists
				SET @p_result = 1
				SET @p_message = ''No lock exists for this record''
			END
			ELSE IF @v_existing_user = @p_user_id AND @v_existing_session = @p_session_id
			BEGIN
				-- User owns the lock - release it
				DELETE FROM LOCK_RECORDS 
				WHERE RECORD_ID = @p_record_id 
				  AND RECORD_TYPE = @p_record_type
				  AND USER_ID = @p_user_id
				  AND SESSION_ID = @p_session_id
				
				SET @p_result = 1
				SET @p_message = ''Lock released successfully''
			END
			ELSE
			BEGIN
				-- Lock is owned by different user/session
				SET @p_result = 0
				SET @p_message = ''Cannot release lock owned by different user/session''
			END
			
			COMMIT TRANSACTION
		END TRY
		BEGIN CATCH
			ROLLBACK TRANSACTION
			SET @p_result = 0
			SET @p_message = ''Error releasing lock: '' + ERROR_MESSAGE()
		END CATCH
	END
	')
	
	-- Procedure to check if a record is locked
	IF OBJECT_ID('CHECK_RECORD_LOCK', 'P') IS NOT NULL
		DROP PROCEDURE CHECK_RECORD_LOCK
	
	PRINT 'Creating CHECK_RECORD_LOCK procedure...'
	EXEC('
	CREATE PROCEDURE CHECK_RECORD_LOCK (
		@p_record_id NVARCHAR(50),
		@p_record_type NVARCHAR(10),
		@p_is_locked INT OUTPUT,
		@p_lock_owner NVARCHAR(50) OUTPUT,
		@p_lock_timestamp DATETIME OUTPUT,
		@p_expiry_time DATETIME OUTPUT,
		@p_lock_type NVARCHAR(10) OUTPUT,
		@p_can_edit INT OUTPUT,
		@p_requesting_user NVARCHAR(50) = NULL,
		@p_requesting_session NVARCHAR(100) = NULL
	)
	AS
	BEGIN
		DECLARE @v_existing_count INT
		
		SET NOCOUNT ON
		
		-- Clean up expired locks first
		DELETE FROM LOCK_RECORDS WHERE EXPIRY_TIME < GETDATE()
		
		-- Check current lock status
		SELECT @v_existing_count = COUNT(*),
			   @p_lock_owner = MAX(USER_ID),
			   @p_lock_timestamp = MAX(LOCK_TIMESTAMP),
			   @p_expiry_time = MAX(EXPIRY_TIME),
			   @p_lock_type = MAX(LOCK_TYPE)
		FROM LOCK_RECORDS 
		WHERE RECORD_ID = @p_record_id 
		  AND RECORD_TYPE = @p_record_type
		
		IF @v_existing_count > 0
		BEGIN
			SET @p_is_locked = 1
			-- Check if requesting user can edit
			IF @p_requesting_user IS NOT NULL AND @p_requesting_session IS NOT NULL
			BEGIN
				IF @p_lock_owner = @p_requesting_user
				BEGIN
					-- Check if same session
					SELECT @v_existing_count = COUNT(*)
					FROM LOCK_RECORDS 
					WHERE RECORD_ID = @p_record_id 
					  AND RECORD_TYPE = @p_record_type
					  AND USER_ID = @p_requesting_user
					  AND SESSION_ID = @p_requesting_session
					
					SET @p_can_edit = CASE WHEN @v_existing_count > 0 THEN 1 ELSE 0 END
				END
				ELSE
					SET @p_can_edit = 0
			END
			ELSE
				SET @p_can_edit = 0
		END
		ELSE
		BEGIN
			SET @p_is_locked = 0
			SET @p_lock_owner = NULL
			SET @p_lock_timestamp = NULL
			SET @p_expiry_time = NULL
			SET @p_lock_type = NULL
			SET @p_can_edit = 1
		END
	END
	')
	
	-- Procedure to cleanup expired locks
	IF OBJECT_ID('CLEANUP_EXPIRED_LOCKS', 'P') IS NOT NULL
		DROP PROCEDURE CLEANUP_EXPIRED_LOCKS
	
	PRINT 'Creating CLEANUP_EXPIRED_LOCKS procedure...'
	EXEC('
	CREATE PROCEDURE CLEANUP_EXPIRED_LOCKS (
		@p_records_cleaned INT OUTPUT
	)
	AS
	BEGIN
		SET NOCOUNT ON
		
		-- Delete expired locks
		DELETE FROM LOCK_RECORDS WHERE EXPIRY_TIME < GETDATE()
		
		SET @p_records_cleaned = @@ROWCOUNT
	END
	')
	
	-- Procedure to force release all locks for a user/session
	IF OBJECT_ID('FORCE_RELEASE_USER_LOCKS', 'P') IS NOT NULL
		DROP PROCEDURE FORCE_RELEASE_USER_LOCKS
	
	PRINT 'Creating FORCE_RELEASE_USER_LOCKS procedure...'
	EXEC('
	CREATE PROCEDURE FORCE_RELEASE_USER_LOCKS (
		@p_user_id NVARCHAR(50) = NULL,
		@p_session_id NVARCHAR(100) = NULL,
		@p_records_released INT OUTPUT
	)
	AS
	BEGIN
		SET NOCOUNT ON
		
		IF @p_user_id IS NOT NULL AND @p_session_id IS NOT NULL
		BEGIN
			-- Release locks for specific user and session
			DELETE FROM LOCK_RECORDS 
			WHERE USER_ID = @p_user_id 
			  AND SESSION_ID = @p_session_id
		END
		ELSE IF @p_user_id IS NOT NULL
		BEGIN
			-- Release all locks for specific user
			DELETE FROM LOCK_RECORDS 
			WHERE USER_ID = @p_user_id
		END
		ELSE IF @p_session_id IS NOT NULL
		BEGIN
			-- Release all locks for specific session
			DELETE FROM LOCK_RECORDS 
			WHERE SESSION_ID = @p_session_id
		END
		ELSE
		BEGIN
			-- No parameters provided - error
			RAISERROR(''Must provide either user_id or session_id or both'', 16, 1)
			RETURN
		END
		
		SET @p_records_released = @@ROWCOUNT
	END
	')
	
	-- Mark the update step as completed
	execute update_end_step @p_update_filename = @filename;
	PRINT 'Update step ' + @filename + ' completed successfully.'
End