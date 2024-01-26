/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/27/2019
    versions: WEB
      issue: 
       desc: Add additional fields to the G_HOST_VENDOR... tables for capturing errors
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190827d'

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
  IF COL_LENGTH('G_HOST_VENDOR_COMMODITY_STATUS','ERROR_CODE') IS NULL
    ALTER TABLE G_HOST_VENDOR_COMMODITY_STATUS ADD ERROR_CODE NUMERIC(1,0);
	
  IF COL_LENGTH('G_HOST_VENDOR_COMMODITY_STATUS','ERROR_MSG') IS NULL
    ALTER TABLE G_HOST_VENDOR_COMMODITY_STATUS ADD ERROR_MSG NVARCHAR(MAX);
	
  IF COL_LENGTH('G_HOST_VENDOR_PART_STATUS','ERROR_CODE') IS NULL
    ALTER TABLE G_HOST_VENDOR_PART_STATUS ADD ERROR_CODE NUMERIC(1,0);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go