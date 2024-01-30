/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 11/03/2023
   versions: 10.18
   issue: 1994962
   desc:  Add column 'WAREHOUSE' in GT_MASTER, GT_MASTER_HIST and STG_GAGE_MASTER table and columns 'WAREHOUSE_VALIDATE' and 'LOCK_WAREHOUSE' in GT_TYPE and GT_TYPE_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231103a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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

	set @ex = dbo.columnExists('GT_TYPE', 'WAREHOUSE_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE GT_TYPE ADD WAREHOUSE_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('GT_TYPE', 'LOCK_WAREHOUSE');
	if @ex < 1
	begin
	  ALTER TABLE GT_TYPE ADD LOCK_WAREHOUSE nvarchar(1) DEFAULT ('F') NOT NULL;
	end;

	set @ex = dbo.columnExists('GT_TYPE_HIST', 'WAREHOUSE_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE GT_TYPE_HIST ADD WAREHOUSE_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('GT_TYPE_HIST', 'LOCK_WAREHOUSE');
	if @ex < 1
	begin
	  ALTER TABLE GT_TYPE_HIST ADD LOCK_WAREHOUSE nvarchar(1) DEFAULT ('F') NOT NULL;
	end;

    set @ex = dbo.columnExists('GT_MASTER', 'WAREHOUSE');
	if @ex < 1
	begin
	  ALTER TABLE GT_MASTER ADD WAREHOUSE nvarchar(8);
	end;

    set @ex = dbo.columnExists('STG_GAGE_MASTER', 'WAREHOUSE');
	if @ex < 1
	begin
	  ALTER TABLE STG_GAGE_MASTER ADD WAREHOUSE nvarchar(8);
	end;

	set @ex = dbo.columnExists('GT_MASTER_HIST', 'WAREHOUSE');
	if @ex < 1
	begin
	  ALTER TABLE GT_MASTER_HIST ADD WAREHOUSE nvarchar(8);
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
