/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/11/2019
   versions: WEB
      issue: TQ-1177
       desc: Add INVENTORY_ITEM_NUMBER Column in RI_TRANSACT
 New Fields: INVENTORY_ITEM_NUMBER
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191111a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
  IF COL_LENGTH('RI_TRANSACT','INVENTORY_ITEM_NUMBER') IS NULL
    ALTER TABLE RI_TRANSACT ADD INVENTORY_ITEM_NUMBER nvarchar(60);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191111a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE RI_TRANSACT SET INVENTORY_ITEM_NUMBER = (SELECT INVENTORY_ITEM_NUMBER FROM RI_TRANSACT_EXT WHERE RI_TRANSACT.RI_TRANSACT_PK = RI_TRANSACT_EXT.RI_TRANSACT_PK);
	
  if exists (select * from sysobjects where name = 'RI_TRANSACT_EXT')
    DROP TABLE RI_TRANSACT_EXT;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
