/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 03/06/2020
   versions: 7.10
      issue: 38940
       desc: Add new columns in G_ITEM_MASTER_EXT, TCM_INVENTORY, TCM_INVENTORY_HIST tables.
       
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200306a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'LIFE_LIMIT_DAYS');
	if @ex < 1
	begin
		ALTER TABLE G_ITEM_MASTER_EXT ADD LIFE_LIMIT_DAYS numeric(10,0) DEFAULT 0;
	end;

	set @ex = dbo.columnExists('TCM_INVENTORY', 'LIFE_LIMIT_DAYS');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY ADD LIFE_LIMIT_DAYS numeric(10,0) DEFAULT 0;
	end;

	set @ex = dbo.columnExists('TCM_INVENTORY', 'LIFE_LIMIT_EXP_DATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY ADD LIFE_LIMIT_EXP_DATE datetime;
	end;

	set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'LIFE_LIMIT_DAYS');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY_HIST ADD LIFE_LIMIT_DAYS numeric(10,0) DEFAULT 0;
	end;

	set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'LIFE_LIMIT_EXP_DATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_INVENTORY_HIST ADD LIFE_LIMIT_EXP_DATE datetime;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go