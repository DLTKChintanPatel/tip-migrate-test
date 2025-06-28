/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/08/2019
   versions: WEB
      issue: 
       desc: Create RI_TRANSACT_EXT table to add INVENTORY_ITEM_NUMBER to RI Transaction
 New Fields: INVENTORY_ITEM_NUMBER	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190508c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  if Not exists (select * from sysobjects where name = 'RI_TRANSACT_EXT')
    CREATE TABLE RI_TRANSACT_EXT (
	  RI_TRANSACT_PK numeric(10,0) NOT NULL,
	  INVENTORY_ITEM_NUMBER nvarchar(100),
	  BUSINESS_UNIT nvarchar(3) NOT NULL
	);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
