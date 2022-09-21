/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/21/2022
   versions: 10.0.0.17
      issue: TWJ-8182
       desc: Add ALW_REVERSE_STARTED_OP_STEP and ALW_REVERSE_COMPLETED_OP_STEP columns to SFE_PWADMIN table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm220921a'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_REVERSE_STARTED_OP_STEP');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_REVERSE_STARTED_OP_STEP nvarchar(1) DEFAULT 'T' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('SFE_PWADMIN', 'ALW_REVERSE_COMPLETED_OP_STEP');
	if @ex < 1
	begin
		ALTER TABLE SFE_PWADMIN ADD ALW_REVERSE_COMPLETED_OP_STEP nvarchar(1) DEFAULT 'F' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
