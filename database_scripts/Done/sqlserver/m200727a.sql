/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/27/2020
   versions: 10.0.0.14
      issue: TWJ-362
       desc: Increase length of PART_REVISION fields in STG_ALT
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200727a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	ALTER TABLE STG_ALT_ITEM ALTER COLUMN SUPPLIER_PART_REV NVARCHAR(20);
	
	ALTER TABLE STG_ALT_ITEM ALTER COLUMN MFG_PART_REV NVARCHAR(20);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
