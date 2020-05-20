/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/13/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_OPERATION table
 New Fields: HOST_LAST_MODIFIED_DATE, HOST_LAST_IMPORT_DATE
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200214c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
    IF COL_LENGTH('STG_OPERATION','ORGANIZATION_ID') IS NOT NULL
	 EXEC sp_rename 'STG_OPERATION.ORGANIZATION_ID', 'HOST_ORGANIZATION', 'COLUMN';
	
    IF COL_LENGTH('STG_OPERATION','DATE_MODIFIED') IS NOT NULL  
	 ALTER TABLE STG_OPERATION DROP COLUMN DATE_MODIFIED;
    IF COL_LENGTH('STG_OPERATION','WHO_MODIFIED') IS NOT NULL 
	 ALTER TABLE STG_OPERATION DROP COLUMN WHO_MODIFIED;
	IF COL_LENGTH('STG_OPERATION','LAST_UPDATE_DATE') IS NOT NULL 
	 ALTER TABLE STG_OPERATION DROP COLUMN LAST_UPDATE_DATE;

	IF COL_LENGTH('STG_OPERATION','HOST_LAST_MODIFIED_DATE') IS NULL
	 ALTER TABLE STG_OPERATION ADD HOST_LAST_MODIFIED_DATE DATETIME;
	IF COL_LENGTH('STG_OPERATION','HOST_LAST_IMPORT_DATE') IS NULL
	 ALTER TABLE STG_OPERATION ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go