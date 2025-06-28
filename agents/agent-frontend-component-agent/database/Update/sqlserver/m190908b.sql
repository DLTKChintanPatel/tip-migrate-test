/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/08/2019
   versions: 
      issue:
       desc: Column INVENTORY_ITEM_NUMBER length limit be changed to 60 characters
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190908b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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

  IF COL_LENGTH('TCM_INVENTORY','INVENTORY_ITEM_NUMBER') IS NOT NULL
    ALTER TABLE TCM_INVENTORY ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(60) NOT NULL;

  if Not exists (select * from sysindexes where name = 'TCM_INVENTORY0001')
    CREATE UNIQUE INDEX TCM_INVENTORY0001 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER,BUSINESS_UNIT);

  IF COL_LENGTH('TCM_INVENTORY_HIST','INVENTORY_ITEM_NUMBER') IS NOT NULL
    ALTER TABLE TCM_INVENTORY_HIST ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(60) NOT NULL;

  IF COL_LENGTH('TCM_TRANSACTION','INVENTORY_ITEM_NUMBER') IS NOT NULL
    ALTER TABLE TCM_TRANSACTION ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(60) NOT NULL;

  IF COL_LENGTH('IM_MATERIAL_ALLOCATION','INVENTORY_ITEM_NUMBER') IS NOT NULL
    ALTER TABLE IM_MATERIAL_ALLOCATION ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(60) NOT NULL;

  IF COL_LENGTH('TCM_INVENTORY_REQUALIFICATION','INVENTORY_ITEM_NUMBER') IS NOT NULL
    ALTER TABLE TCM_INVENTORY_REQUALIFICATION ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(60) NOT NULL;

  IF COL_LENGTH('RI_TRANSACT_EXT','INVENTORY_ITEM_NUMBER') IS NOT NULL
    ALTER TABLE RI_TRANSACT_EXT ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(60);

  IF COL_LENGTH('SN_LOWER_LEVEL_EXT','INVENTORY_ITEM_NUMBER') IS NOT NULL
    ALTER TABLE SN_LOWER_LEVEL_EXT ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(60);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
