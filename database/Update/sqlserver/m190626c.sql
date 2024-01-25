/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: TQ-99
       desc: New column for store VENDOR_SITE_ID
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190626c'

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
  IF COL_LENGTH('STG_VENDOR_SITES','HOST_SITE_ID') IS NULL
    ALTER TABLE STG_VENDOR_SITES ADD HOST_SITE_ID nvarchar(40);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
