/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/17/2020
    versions: WEB
      issue: 1804
       desc: Set Default value for HOST_MRP_TYPE column
*/


DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200117a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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

	UPDATE STG_VENDOR SET HOST_MRP_TYPE = 'TIPQA' WHERE HOST_MRP_TYPE IS NULL;
	
	IF COL_LENGTH('STG_VENDOR','HOST_MRP_TYPE') IS NOT NULL
	 ALTER TABLE STG_VENDOR ALTER COLUMN HOST_MRP_TYPE nvarchar(12) NOT NULL;
	 
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_VENDOR'
    AND column_name = 'HOST_MRP_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_VENDOR ADD DEFAULT 'TIPQA' FOR HOST_MRP_TYPE;

	UPDATE STG_PROJECT SET HOST_MRP_TYPE = 'TIPQA' WHERE HOST_MRP_TYPE IS NULL;
	
	IF COL_LENGTH('STG_PROJECT','HOST_MRP_TYPE') IS NOT NULL
	 ALTER TABLE STG_PROJECT ALTER COLUMN HOST_MRP_TYPE NVARCHAR(12) NOT NULL;
	 
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_PROJECT'
    AND column_name = 'HOST_MRP_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_PROJECT ADD DEFAULT 'TIPQA' FOR HOST_MRP_TYPE;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go