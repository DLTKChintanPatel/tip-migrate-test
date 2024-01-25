/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/09/2021
   versions: 10.0.0.16
      issue: TWJ-6386
       desc: Change LOCATOR_ID DataType in G_SN_TRANSACTIONS, G_LOT_TRANSACTIONS, G_HOST_TRANS, 
			STG_INV_TRANSACTIONS, G_WORK_ORDERS_PICK_LIST, STG_WO_PICK_LIST tables.
 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211209b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
  if exists (select * from INFORMATION_SCHEMA.columns where column_name = 'LOCATOR_ID' and table_name = 'G_SN_TRANSACTIONS ')
    ALTER TABLE G_SN_TRANSACTIONS ALTER COLUMN LOCATOR_ID NVARCHAR (15);
	
  if exists (select * from INFORMATION_SCHEMA.columns where column_name = 'LOCATOR_ID' and table_name = 'G_LOT_TRANSACTIONS ')
    ALTER TABLE G_LOT_TRANSACTIONS ALTER COLUMN LOCATOR_ID NVARCHAR (15);
	
  if exists (select * from INFORMATION_SCHEMA.columns where column_name = 'LOCATOR_ID' and table_name = 'STG_INV_TRANSACTIONS ')
    ALTER TABLE STG_INV_TRANSACTIONS ALTER COLUMN LOCATOR_ID NVARCHAR (15);
	
  if exists (select * from INFORMATION_SCHEMA.columns where column_name = 'LOCATOR_ID' and table_name = 'G_HOST_TRANS ')
    ALTER TABLE G_HOST_TRANS ALTER COLUMN LOCATOR_ID NVARCHAR (15);
	
  if exists (select * from INFORMATION_SCHEMA.columns where column_name = 'LOCATOR_ID' and table_name = 'G_WORK_ORDERS_PICK_LIST ')
    ALTER TABLE G_WORK_ORDERS_PICK_LIST ALTER COLUMN LOCATOR_ID NVARCHAR (15);
	
  if exists (select * from INFORMATION_SCHEMA.columns where column_name = 'LOCATOR_ID' and table_name = 'STG_WO_PICK_LIST ')
    ALTER TABLE STG_WO_PICK_LIST ALTER COLUMN LOCATOR_ID NVARCHAR (15);
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go