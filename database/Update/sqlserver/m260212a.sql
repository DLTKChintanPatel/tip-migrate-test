/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Claude Code Assistant
   date: 02/12/2026
   versions: 10.19.10
   issue: Bug 2550183 - Asset requirement on operation code showing additional requirements after modifying the operation code
   desc: Add PLAN_NUMBER and PLAN_REVISION columns to OP_CRIT_REQ_TOOLS table to filter asset requirements by plan
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm260212a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = 'TBD';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	-- Add PLAN_NUMBER column if it doesn't exist
	set @cnt = (SELECT COUNT(*)
				FROM INFORMATION_SCHEMA.COLUMNS
				WHERE TABLE_NAME = 'OP_CRIT_REQ_TOOLS'
				AND COLUMN_NAME = 'PLAN_NUMBER');

	if @cnt = 0
	begin
		PRINT 'Adding PLAN_NUMBER column to OP_CRIT_REQ_TOOLS';
		ALTER TABLE OP_CRIT_REQ_TOOLS ADD PLAN_NUMBER BIGINT NOT NULL DEFAULT 0;
		PRINT 'Successfully added PLAN_NUMBER column';
	end
	else
	begin
		PRINT 'PLAN_NUMBER column already exists in OP_CRIT_REQ_TOOLS';
	end;

	-- Add PLAN_REVISION column if it doesn't exist
	set @cnt = (SELECT COUNT(*)
				FROM INFORMATION_SCHEMA.COLUMNS
				WHERE TABLE_NAME = 'OP_CRIT_REQ_TOOLS'
				AND COLUMN_NAME = 'PLAN_REVISION');

	if @cnt = 0
	begin
		PRINT 'Adding PLAN_REVISION column to OP_CRIT_REQ_TOOLS';
		ALTER TABLE OP_CRIT_REQ_TOOLS ADD PLAN_REVISION BIGINT NOT NULL DEFAULT 0;
		PRINT 'Successfully added PLAN_REVISION column';
	end
	else
	begin
		PRINT 'PLAN_REVISION column already exists in OP_CRIT_REQ_TOOLS';
	end;

	-- Update index OP_CRIT_REQ_TOOLS001 to include PLAN_NUMBER and PLAN_REVISION
	set @cnt = (SELECT COUNT(*)
				FROM sys.indexes
				WHERE name = 'OP_CRIT_REQ_TOOLS001'
				AND object_id = OBJECT_ID('OP_CRIT_REQ_TOOLS'));

	if @cnt > 0
	begin
		PRINT 'Dropping existing index OP_CRIT_REQ_TOOLS001';
		DROP INDEX OP_CRIT_REQ_TOOLS001 ON OP_CRIT_REQ_TOOLS;
	end;

	PRINT 'Creating new index OP_CRIT_REQ_TOOLS001 with PLAN_NUMBER and PLAN_REVISION';
	CREATE INDEX OP_CRIT_REQ_TOOLS001 ON OP_CRIT_REQ_TOOLS (BUSINESS_UNIT, OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION);
	PRINT 'Successfully created index OP_CRIT_REQ_TOOLS001';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
