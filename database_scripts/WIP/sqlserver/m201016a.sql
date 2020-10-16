/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/16/2020
   versions: 10.0.0.15
      issue: TWJ-783
       desc: Add missing columns in Table APQ_TYPE_HIST, modify business unit column length
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201016a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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


	set @ex = dbo.indexExists('APQ_TYPE_HIST', 'APQ_TYPE_HIST001');
	if @ex = 1
	begin
    DROP INDEX APQ_TYPE_HIST001 ON APQ_TYPE_HIST;
	end;

	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'BUSINESS_UNIT');
	if @ex = 1
	begin
		ALTER TABLE APQ_TYPE_HIST ALTER COLUMN BUSINESS_UNIT nvarchar(3) NOT NULL;
	end;

	set @ex = dbo.indexExists('APQ_TYPE_HIST', 'APQ_TYPE_HIST001');
	if @ex < 1
	begin
    CREATE UNIQUE INDEX APQ_TYPE_HIST001 ON APQ_TYPE_HIST (  [TYPE], TYPE_REV , BUSINESS_UNIT )
	end;

	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'TYPE_ORDER');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE_HIST ADD TYPE_ORDER numeric(10,0) NULL;
	end;

	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'AUTO_ASSIGN_AUTHOR_WCL');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE_HIST ADD	AUTO_ASSIGN_AUTHOR_WCL nvarchar(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;

	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'AUTO_ASSIGN_AUTHOR_WA');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE_HIST ADD	AUTO_ASSIGN_AUTHOR_WA nvarchar(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;

	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'USE_EMAIL_FOR_APQ');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE_HIST ADD	USE_EMAIL_FOR_APQ nvarchar(1) NOT NULL DEFAULT 'T' WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go