/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/24/2024
   versions: 10.19
      issue: 2226803
       desc: Adding REQUIRE_COMMENT_ON_DATE_EXTENDED field in APQ_TYPE, APQ_TYPE_HIST tables and REASON_DATE_EXTENDED field in APQ_TASK_PLAN and APQ_TASK_PLAN_HIST tables.
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm241024c'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	set @ex = dbo.columnExists('APQ_TYPE', 'REQUIRE_COMMENT_ON_DATE_EXTENDED');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE ADD REQUIRE_COMMENT_ON_DATE_EXTENDED NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;
	
	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'REQUIRE_COMMENT_ON_DATE_EXTENDED');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE_HIST ADD REQUIRE_COMMENT_ON_DATE_EXTENDED NVARCHAR(1) DEFAULT 'F' NOT NULL;
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN', 'REASON_DATE_EXTENDED');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN ADD REASON_DATE_EXTENDED NVARCHAR(255) NULL;
	end;
	
	set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'REASON_DATE_EXTENDED');
	if @ex < 1
	begin
		ALTER TABLE APQ_TASK_PLAN_HIST ADD REASON_DATE_EXTENDED NVARCHAR(255) NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  EXECUTE update_end_step @p_update_filename = @filename;
END;

GO

