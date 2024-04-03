/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 11/03/2023
   versions: 10.18
   issue: 1994962
   desc:  Add column 'WAREHOUSE' in GT_MASTER, GT_MASTER_HIST and STG_GAGE_MASTER table and columns 'WAREHOUSE_VALIDATE' and 'LOCK_WAREHOUSE' in GT_TYPE and GT_TYPE_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231103z'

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

	set @ex = dbo.columnExists('DM_WHERE_USED', 'PART_ASSET_NUM');
	if @ex < 1
	begin
	  ALTER TABLE DM_WHERE_USED ADD PART_ASSET_NUM nvarchar(50);
	end;

    set @ex = dbo.columnExists('DM_WHERE_USED', 'CRIT_TASK_SERIAL');
	if @ex < 1
	begin
	  ALTER TABLE DM_WHERE_USED ADD CRIT_TASK_SERIAL nvarchar(40);
	end;

	set @ex = dbo.columnExists('DM_WHERE_USED', 'PARAM_TYPE_CODE');
	if @ex < 1
	begin
	  ALTER TABLE DM_WHERE_USED ADD PARAM_TYPE_CODE nvarchar(30);
	end;

    set @ex = dbo.columnExists('DM_WHERE_USED', 'ATTACH_BAR_NAME');
	if @ex < 1
	begin
	  ALTER TABLE DM_WHERE_USED ADD ATTACH_BAR_NAME nvarchar(60);
	end;

	set @ex = dbo.columnExists('DM_WHERE_USED', 'SEQ_SUPP_NUM');
	if @ex < 1
	begin
	  ALTER TABLE DM_WHERE_USED ADD SEQ_SUPP_NUM nvarchar(30);
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
