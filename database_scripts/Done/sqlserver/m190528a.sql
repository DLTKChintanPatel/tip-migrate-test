/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/28/2019
   versions: WEB
      issue: 
       desc: Create SN_LOWER_LEVEL_EXT table
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190528a'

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
	CREATE TABLE SN_LOWER_LEVEL_EXT (
	  SN_LOWER_LEVEL_PK numeric(10,0) NOT NULL,
	  CONTAINER nvarchar(50),
	  INVENTORY_ITEM_NUMBER nvarchar(20),
	  TRACE_BY_INVENTORY_ITEM_NUMBER nvarchar(1) DEFAULT ('F') NOT NULL
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190528a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	ALTER TABLE SN_LOWER_LEVEL_EXT ADD CONSTRAINT SN_LOWER_LEVEL_EXT_PK PRIMARY KEY (SN_LOWER_LEVEL_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
