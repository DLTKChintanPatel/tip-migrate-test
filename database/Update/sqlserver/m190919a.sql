/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/19/2019
    versions: WEB
      issue: 
       desc: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190919a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
  if exists (select * from sysindexes where name = 'TCM_INVENTORY0001')
    DROP INDEX TCM_INVENTORY.TCM_INVENTORY0001;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190919a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from sysindexes where name = 'TCM_INVENTORY0001')
    CREATE UNIQUE INDEX TCM_INVENTORY0001 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, PART_NUMBER ,BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go