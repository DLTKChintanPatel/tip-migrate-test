/*
   Quality Database Rollback SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 1 - Database Schema Foundation Agent
       date: 07/31/2025
   versions: 10.0.0
      issue: 2224393
       desc: Rollback script to safely remove the distributed record locking system
             IMPORTANT: Run this script only if you need to completely remove the locking system
*/

PRINT 'Starting rollback of distributed record locking system...'

-- Drop SQL Server Agent Job first
BEGIN TRY
	PRINT 'Removing SQL Server Agent job...'
	
	IF EXISTS (SELECT 1 FROM msdb.dbo.sysjobs WHERE name = 'TIP_Lock_Cleanup_Job')
	BEGIN
		-- Remove job schedule first
		IF EXISTS (SELECT 1 FROM msdb.dbo.sysschedules WHERE name = 'Every_15_Minutes')
		BEGIN
			EXEC msdb.dbo.sp_detach_schedule
				@job_name = N'TIP_Lock_Cleanup_Job',
				@schedule_name = N'Every_15_Minutes'
			
			EXEC msdb.dbo.sp_delete_schedule
				@schedule_name = N'Every_15_Minutes'
		END
		
		-- Delete the job
		EXEC msdb.dbo.sp_delete_job
			@job_name = N'TIP_Lock_Cleanup_Job'
		
		PRINT 'SQL Server Agent job removed successfully.'
	END
	ELSE
		PRINT 'SQL Server Agent job not found.'
END TRY
BEGIN CATCH
	PRINT 'Warning: Could not remove SQL Server Agent job - ' + ERROR_MESSAGE()
END CATCH

-- Drop views
PRINT 'Dropping views...'

IF OBJECT_ID('V_LOCK_CONFLICTS', 'V') IS NOT NULL
BEGIN
	DROP VIEW V_LOCK_CONFLICTS
	PRINT 'V_LOCK_CONFLICTS view dropped.'
END
ELSE
	PRINT 'Warning: V_LOCK_CONFLICTS view not found.'

IF OBJECT_ID('V_CURRENT_LOCKS', 'V') IS NOT NULL
BEGIN
	DROP VIEW V_CURRENT_LOCKS
	PRINT 'V_CURRENT_LOCKS view dropped.'
END
ELSE
	PRINT 'Warning: V_CURRENT_LOCKS view not found.'

-- Drop triggers
PRINT 'Dropping triggers...'

IF OBJECT_ID('TRG_NONCONFORM_STATUS_LOCK_RELEASE', 'TR') IS NOT NULL
BEGIN
	DROP TRIGGER TRG_NONCONFORM_STATUS_LOCK_RELEASE
	PRINT 'TRG_NONCONFORM_STATUS_LOCK_RELEASE trigger dropped.'
END
ELSE
	PRINT 'Warning: TRG_NONCONFORM_STATUS_LOCK_RELEASE trigger not found.'

IF OBJECT_ID('TRG_NONCONFORM_LOCK_CLEANUP', 'TR') IS NOT NULL
BEGIN
	DROP TRIGGER TRG_NONCONFORM_LOCK_CLEANUP
	PRINT 'TRG_NONCONFORM_LOCK_CLEANUP trigger dropped.'
END
ELSE
	PRINT 'Warning: TRG_NONCONFORM_LOCK_CLEANUP trigger not found.'

IF OBJECT_ID('TRG_LOCK_RECORDS_UPDATE', 'TR') IS NOT NULL
BEGIN
	DROP TRIGGER TRG_LOCK_RECORDS_UPDATE
	PRINT 'TRG_LOCK_RECORDS_UPDATE trigger dropped.'
END
ELSE
	PRINT 'Warning: TRG_LOCK_RECORDS_UPDATE trigger not found.'

-- Drop stored procedures and functions
PRINT 'Dropping stored procedures and functions...'

IF OBJECT_ID('FORCE_RELEASE_USER_LOCKS', 'P') IS NOT NULL
BEGIN
	DROP PROCEDURE FORCE_RELEASE_USER_LOCKS
	PRINT 'FORCE_RELEASE_USER_LOCKS procedure dropped.'
END
ELSE
	PRINT 'Warning: FORCE_RELEASE_USER_LOCKS procedure not found.'

IF OBJECT_ID('CLEANUP_EXPIRED_LOCKS', 'P') IS NOT NULL
BEGIN
	DROP PROCEDURE CLEANUP_EXPIRED_LOCKS
	PRINT 'CLEANUP_EXPIRED_LOCKS procedure dropped.'
END
ELSE
	PRINT 'Warning: CLEANUP_EXPIRED_LOCKS procedure not found.'

IF OBJECT_ID('CHECK_RECORD_LOCK', 'P') IS NOT NULL
BEGIN
	DROP PROCEDURE CHECK_RECORD_LOCK
	PRINT 'CHECK_RECORD_LOCK procedure dropped.'
END
ELSE
	PRINT 'Warning: CHECK_RECORD_LOCK procedure not found.'

IF OBJECT_ID('RELEASE_RECORD_LOCK', 'P') IS NOT NULL
BEGIN
	DROP PROCEDURE RELEASE_RECORD_LOCK
	PRINT 'RELEASE_RECORD_LOCK procedure dropped.'
END
ELSE
	PRINT 'Warning: RELEASE_RECORD_LOCK procedure not found.'

IF OBJECT_ID('ACQUIRE_RECORD_LOCK', 'P') IS NOT NULL
BEGIN
	DROP PROCEDURE ACQUIRE_RECORD_LOCK
	PRINT 'ACQUIRE_RECORD_LOCK procedure dropped.'
END
ELSE
	PRINT 'Warning: ACQUIRE_RECORD_LOCK procedure not found.'

IF OBJECT_ID('GET_NEXT_LOCK_ID', 'FN') IS NOT NULL
BEGIN
	DROP FUNCTION GET_NEXT_LOCK_ID
	PRINT 'GET_NEXT_LOCK_ID function dropped.'
END
ELSE
	PRINT 'Warning: GET_NEXT_LOCK_ID function not found.'

-- Drop indexes
PRINT 'Dropping indexes...'

IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_TYPE_TIME')
BEGIN
	DROP INDEX IDX_LOCK_RECORDS_TYPE_TIME ON LOCK_RECORDS
	PRINT 'IDX_LOCK_RECORDS_TYPE_TIME index dropped.'
END
ELSE
	PRINT 'Warning: IDX_LOCK_RECORDS_TYPE_TIME index not found.'

IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_EXPIRY')
BEGIN
	DROP INDEX IDX_LOCK_RECORDS_EXPIRY ON LOCK_RECORDS
	PRINT 'IDX_LOCK_RECORDS_EXPIRY index dropped.'
END
ELSE
	PRINT 'Warning: IDX_LOCK_RECORDS_EXPIRY index not found.'

IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_SESSION')
BEGIN
	DROP INDEX IDX_LOCK_RECORDS_SESSION ON LOCK_RECORDS
	PRINT 'IDX_LOCK_RECORDS_SESSION index dropped.'
END
ELSE
	PRINT 'Warning: IDX_LOCK_RECORDS_SESSION index not found.'

IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_USER')
BEGIN
	DROP INDEX IDX_LOCK_RECORDS_USER ON LOCK_RECORDS
	PRINT 'IDX_LOCK_RECORDS_USER index dropped.'
END
ELSE
	PRINT 'Warning: IDX_LOCK_RECORDS_USER index not found.'

IF EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_LOCK_RECORDS_UNIQUE')
BEGIN
	DROP INDEX IDX_LOCK_RECORDS_UNIQUE ON LOCK_RECORDS
	PRINT 'IDX_LOCK_RECORDS_UNIQUE index dropped.'
END
ELSE
	PRINT 'Warning: IDX_LOCK_RECORDS_UNIQUE index not found.'

-- Drop the main table
PRINT 'Dropping LOCK_RECORDS table...'

IF OBJECT_ID('LOCK_RECORDS', 'U') IS NOT NULL
BEGIN
	DROP TABLE LOCK_RECORDS
	PRINT 'LOCK_RECORDS table dropped successfully.'
END
ELSE
	PRINT 'Warning: LOCK_RECORDS table not found.'

-- Remove entry from Z_GLOBAL_ID
PRINT 'Removing LOCK_RECORDS_ID from Z_GLOBAL_ID...'

IF EXISTS (SELECT * FROM Z_GLOBAL_ID WHERE NAME = 'LOCK_RECORDS_ID')
BEGIN
	DELETE FROM Z_GLOBAL_ID WHERE NAME = 'LOCK_RECORDS_ID'
	PRINT 'LOCK_RECORDS_ID removed from Z_GLOBAL_ID.'
END
ELSE
	PRINT 'LOCK_RECORDS_ID not found in Z_GLOBAL_ID.'

-- Mark the update steps as not completed (optional - allows re-running the installation)
PRINT 'Marking update steps as not completed...'

UPDATE SQL_UPDATE 
SET COMPLETED = NULL 
WHERE UPDATE_FILENAME IN ('m20250731a', 'm20250731b', 'm20250731c')

IF @@ROWCOUNT > 0
	PRINT 'Update step status reset - scripts can be re-run if needed.'
ELSE
	PRINT 'No update step records found to reset.'

PRINT 'Rollback of distributed record locking system completed.'
PRINT 'All components have been removed from the database.'