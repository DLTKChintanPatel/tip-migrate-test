/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 1 - Database Schema Foundation Agent
       date: 07/31/2025
   versions: 10.0.0
      issue: 2224393
       desc: Create database triggers and views for automatic lock cleanup and maintenance
New Triggers: TRG_LOCK_RECORDS_UPDATE, TRG_NONCONFORM_LOCK_CLEANUP, TRG_NONCONFORM_STATUS_LOCK_RELEASE
New Views: V_CURRENT_LOCKS, V_LOCK_CONFLICTS
New Jobs: LOCK_CLEANUP_JOB (SQL Server Agent Job)
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm20250731c'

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
	--			Create lock management triggers and views
	-- ----------------------------------------------------------------------
	
	-- Trigger to automatically set MODIFIED_DATE on updates
	IF OBJECT_ID('TRG_LOCK_RECORDS_UPDATE', 'TR') IS NOT NULL
		DROP TRIGGER TRG_LOCK_RECORDS_UPDATE
	
	PRINT 'Creating TRG_LOCK_RECORDS_UPDATE trigger...'
	EXEC('
	CREATE TRIGGER TRG_LOCK_RECORDS_UPDATE
	ON LOCK_RECORDS
	AFTER UPDATE
	AS
	BEGIN
		SET NOCOUNT ON
		
		UPDATE lr
		SET MODIFIED_DATE = GETDATE()
		FROM LOCK_RECORDS lr
		INNER JOIN inserted i ON lr.LOCK_RECORDS_PK = i.LOCK_RECORDS_PK
	END
	')
	
	-- Trigger to automatically cleanup expired locks when NONCONFORM is accessed
	IF OBJECT_ID('TRG_NONCONFORM_LOCK_CLEANUP', 'TR') IS NOT NULL
		DROP TRIGGER TRG_NONCONFORM_LOCK_CLEANUP
	
	PRINT 'Creating TRG_NONCONFORM_LOCK_CLEANUP trigger...'
	EXEC('
	CREATE TRIGGER TRG_NONCONFORM_LOCK_CLEANUP
	ON NONCONFORM
	AFTER INSERT, UPDATE
	AS
	BEGIN
		SET NOCOUNT ON
		
		DECLARE @v_cleaned_count INT
		
		-- Only cleanup occasionally to avoid performance impact
		-- Use MOD function with NCSN to distribute cleanup across operations
		IF EXISTS (SELECT 1 FROM inserted WHERE NCSN % 10 = 0)
		BEGIN
			BEGIN TRY
				-- Clean up expired locks
				DELETE FROM LOCK_RECORDS WHERE EXPIRY_TIME < GETDATE()
				SET @v_cleaned_count = @@ROWCOUNT
				
				-- Log cleanup if significant number of locks were cleaned
				IF @v_cleaned_count > 0 AND OBJECT_ID(''G_AUDIT_HOURLY_CNT'', ''U'') IS NOT NULL
				BEGIN
					INSERT INTO G_AUDIT_HOURLY_CNT (AUDIT_DATE, AUDIT_TYPE, COUNT_VALUE, COMMENTS)
					VALUES (GETDATE(), ''LOCK_CLEANUP'', @v_cleaned_count, ''Automatic lock cleanup from NONCONFORM trigger'')
				END
			END TRY
			BEGIN CATCH
				-- Don''t fail the main operation if cleanup fails
			END CATCH
		END
	END
	')
	
	-- Trigger to automatically release locks when a NONCONFORM record is closed
	IF OBJECT_ID('TRG_NONCONFORM_STATUS_LOCK_RELEASE', 'TR') IS NOT NULL
		DROP TRIGGER TRG_NONCONFORM_STATUS_LOCK_RELEASE
	
	PRINT 'Creating TRG_NONCONFORM_STATUS_LOCK_RELEASE trigger...'
	EXEC('
	CREATE TRIGGER TRG_NONCONFORM_STATUS_LOCK_RELEASE
	ON NONCONFORM
	AFTER UPDATE
	AS
	BEGIN
		SET NOCOUNT ON
		
		BEGIN TRY
			-- When NC is closed, release any locks on this record
			DELETE lr
			FROM LOCK_RECORDS lr
			INNER JOIN inserted i ON CAST(i.NCSN AS NVARCHAR(50)) = lr.RECORD_ID AND lr.RECORD_TYPE = ''NC''
			INNER JOIN deleted d ON i.NCSN = d.NCSN
			WHERE i.NC_STATUS = ''CLS'' AND d.NC_STATUS != ''CLS''
		END TRY
		BEGIN CATCH
			-- Don''t fail the main operation if lock release fails
		END CATCH
	END
	')
	
	-- Create a view to easily see current locks with user information
	IF OBJECT_ID('V_CURRENT_LOCKS', 'V') IS NOT NULL
		DROP VIEW V_CURRENT_LOCKS
	
	PRINT 'Creating V_CURRENT_LOCKS view...'
	EXEC('
	CREATE VIEW V_CURRENT_LOCKS AS
	SELECT 
		lr.LOCK_ID,
		lr.RECORD_ID,
		lr.RECORD_TYPE,
		lr.USER_ID,
		ac.FIRSTNAME + '' '' + ac.LASTNAME AS USER_NAME,
		ac.EMAIL AS USER_EMAIL,
		lr.SESSION_ID,
		lr.LOCK_TIMESTAMP,
		lr.LOCK_TYPE,
		lr.EXPIRY_TIME,
		CASE 
			WHEN lr.EXPIRY_TIME < GETDATE() THEN ''EXPIRED''
			WHEN lr.EXPIRY_TIME < DATEADD(MINUTE, 5, GETDATE()) THEN ''EXPIRING_SOON''
			ELSE ''ACTIVE''
		END AS LOCK_STATUS,
		lr.HOST_NAME,
		lr.CLIENT_IP,
		CAST(DATEDIFF(MINUTE, GETDATE(), lr.EXPIRY_TIME) AS DECIMAL(10,2)) AS MINUTES_REMAINING
	FROM LOCK_RECORDS lr
	LEFT JOIN AC_IDS ac ON lr.USER_ID = ac.LOGINID
	WHERE lr.EXPIRY_TIME >= DATEADD(DAY, -1, GETDATE()) -- Include recently expired for troubleshooting
	')
	
	-- Create a view to show lock conflicts and potential issues
	IF OBJECT_ID('V_LOCK_CONFLICTS', 'V') IS NOT NULL
		DROP VIEW V_LOCK_CONFLICTS
	
	PRINT 'Creating V_LOCK_CONFLICTS view...'
	EXEC('
	CREATE VIEW V_LOCK_CONFLICTS AS
	SELECT 
		nc.NCSN,
		nc.NCNUMBER,
		nc.NC_STATUS,
		nc.NC_WHO_RESP AS CURRENT_OWNER,
		lr.USER_ID AS LOCK_OWNER,
		lr.LOCK_TIMESTAMP,
		lr.EXPIRY_TIME,
		lr.LOCK_TYPE,
		CASE 
			WHEN nc.NC_WHO_RESP != lr.USER_ID THEN ''OWNERSHIP_MISMATCH''
			WHEN lr.EXPIRY_TIME < GETDATE() THEN ''EXPIRED_LOCK''
			ELSE ''OK''
		END AS CONFLICT_TYPE
	FROM NONCONFORM nc
	INNER JOIN LOCK_RECORDS lr ON CAST(nc.NCSN AS NVARCHAR(50)) = lr.RECORD_ID AND lr.RECORD_TYPE = ''NC''
	WHERE nc.NC_STATUS NOT IN (''CLS'', ''CAN'')
	  AND (nc.NC_WHO_RESP != lr.USER_ID OR lr.EXPIRY_TIME < GETDATE())
	')
	
	-- Create SQL Server Agent Job for periodic cleanup (if SQL Server Agent is available)
	-- Note: This requires appropriate permissions and SQL Server Agent service
	BEGIN TRY
		PRINT 'Attempting to create SQL Server Agent job for lock cleanup...'
		
		-- Check if the job already exists
		IF NOT EXISTS (SELECT 1 FROM msdb.dbo.sysjobs WHERE name = ''TIP_Lock_Cleanup_Job'')
		BEGIN
			-- Create the job
			EXEC msdb.dbo.sp_add_job
				@job_name = N''TIP_Lock_Cleanup_Job'',
				@enabled = 1,
				@description = N''Cleanup expired record locks every 15 minutes'',
				@owner_login_name = N''sa''
			
			-- Add a step to the job
			EXEC msdb.dbo.sp_add_jobstep
				@job_name = N''TIP_Lock_Cleanup_Job'',
				@step_name = N''Cleanup_Expired_Locks'',
				@command = N''DECLARE @cleaned_count INT
EXEC CLEANUP_EXPIRED_LOCKS @p_records_cleaned = @cleaned_count OUTPUT
IF @cleaned_count > 0 AND OBJECT_ID(''''G_AUDIT_HOURLY_CNT'''', ''''U'''') IS NOT NULL
BEGIN
	INSERT INTO G_AUDIT_HOURLY_CNT (AUDIT_DATE, AUDIT_TYPE, COUNT_VALUE, COMMENTS)
	VALUES (GETDATE(), ''''LOCK_CLEANUP_JOB'''', @cleaned_count, ''''Scheduled lock cleanup'''')
END'',
				@database_name = DB_NAME(),
				@on_success_action = 1 -- Quit with success
			
			-- Add a schedule to run every 15 minutes
			EXEC msdb.dbo.sp_add_schedule
				@schedule_name = N''Every_15_Minutes'',
				@freq_type = 4, -- Daily
				@freq_interval = 1,
				@freq_subday_type = 4, -- Minutes
				@freq_subday_interval = 15
			
			-- Attach the schedule to the job
			EXEC msdb.dbo.sp_attach_schedule
				@job_name = N''TIP_Lock_Cleanup_Job'',
				@schedule_name = N''Every_15_Minutes''
			
			-- Add the job to a server
			EXEC msdb.dbo.sp_add_jobserver
				@job_name = N''TIP_Lock_Cleanup_Job''
			
			PRINT ''SQL Server Agent job created successfully.''
		END
		ELSE
			PRINT ''SQL Server Agent job already exists.''
	END TRY
	BEGIN CATCH
		PRINT ''Warning: Could not create SQL Server Agent job. Error: '' + ERROR_MESSAGE()
		PRINT ''This is not critical - lock cleanup will still work through triggers.''
	END CATCH
	
	-- Mark the update step as completed
	execute update_end_step @p_update_filename = @filename;
	PRINT 'Update step ' + @filename + ' completed successfully.'
End