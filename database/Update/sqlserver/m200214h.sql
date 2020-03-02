/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/14/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_REPAIR_ORDER AND STG_WORK_CENTER table fields
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200214h'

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
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_REPAIR_ORDER'
    AND column_name = 'TRANS_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_REPAIR_ORDER ADD DEFAULT 'A' FOR TRANS_TYPE;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_REPAIR_ORDER'
    AND column_name = 'HOST_LAST_IMPORT_DATE' AND column_default is NULL)
	 ALTER TABLE STG_REPAIR_ORDER ADD DEFAULT GETDATE() FOR HOST_LAST_IMPORT_DATE;
	UPDATE STG_REPAIR_ORDER SET HOST_LAST_IMPORT_DATE = GETDATE();
	
	IF COL_LENGTH('STG_REPAIR_ORDER','HOST_LAST_IMPORT_DATE') IS NOT NULL
	 ALTER TABLE STG_REPAIR_ORDER ALTER COLUMN HOST_LAST_IMPORT_DATE DATETIME  NOT NULL;
	IF COL_LENGTH('STG_REPAIR_ORDER','HOST_MRP_TYPE') IS NOT NULL
	 ALTER TABLE STG_REPAIR_ORDER ALTER COLUMN HOST_MRP_TYPE nvarchar(20) NOT NULL;

	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_WORK_CENTER'
    AND column_name = 'TRANS_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_WORK_CENTER ADD DEFAULT 'A' FOR TRANS_TYPE;
	 
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_WORK_CENTER'
    AND column_name = 'R_STATUS' AND column_default is NULL)
	 ALTER TABLE STG_WORK_CENTER ADD DEFAULT 'A' FOR R_STATUS;
	 
	UPDATE STG_WORK_CENTER SET HOST_LAST_IMPORT_DATE = GETDATE();
	
	IF COL_LENGTH('STG_WORK_CENTER','HOST_LAST_IMPORT_DATE') IS NOT NULL
	 ALTER TABLE STG_WORK_CENTER ALTER COLUMN HOST_LAST_IMPORT_DATE DATETIME  NOT NULL;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
