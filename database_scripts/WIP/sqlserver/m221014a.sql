/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/13/2022
   versions: 10.0.0.17
      issue: TWJ-6421
       desc: Add PROCESS_CODE, PART_GROUP, COMM_REF_NUM  columns to AM_RESULT and AM_RESULT_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm221014a'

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
	
	set @ex = dbo.columnExists('AM_RESULT', 'PROCESS_CODE');
	if @ex < 1
	begin
		ALTER TABLE AM_RESULT ADD PROCESS_CODE NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('AM_RESULT', 'PART_GROUP');
	if @ex < 1
	begin
		ALTER TABLE AM_RESULT ADD PART_GROUP NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('AM_RESULT', 'COMM_CODE');
	if @ex < 1
	begin
		ALTER TABLE AM_RESULT ADD COMM_CODE NVARCHAR(81);
	end;
	
	
	
	set @ex = dbo.columnExists('AM_RESULT_HIST', 'PROCESS_CODE');
	if @ex < 1
	begin
		ALTER TABLE AM_RESULT_HIST ADD PROCESS_CODE NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('AM_RESULT_HIST', 'PART_GROUP');
	if @ex < 1
	begin
		ALTER TABLE AM_RESULT_HIST ADD PART_GROUP NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('AM_RESULT_HIST', 'COMM_CODE');
	if @ex < 1
	begin
		ALTER TABLE AM_RESULT_HIST ADD COMM_CODE NVARCHAR(81);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
