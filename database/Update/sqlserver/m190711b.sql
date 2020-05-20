/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for location code interface
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190711b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from sysobjects where name = 'STG_LOCATION_CODES')
    CREATE TABLE STG_LOCATION_CODES(
		LOCATION_CODES_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,	
		BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		LOCATION_CODE NVARCHAR(60) NOT NULL,
		LOCATION_CODE_DESC NVARCHAR(120),
		LOCATION_ID NUMERIC(10,0),
		R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
		TRANS_TYPE NVARCHAR(1) NOT NULL,
		APPLIES_TO_RI NVARCHAR(1) NOT NULL,
		HOST_LAST_MODIFIED_DATE  DATETIME,
		HOST_LAST_IMPORT_DATE DATE DEFAULT GETDATE() NOT NULL,
		HOST_MRP_TYPE  NVARCHAR(12) ,
		HOST_ORGANIZATION NVARCHAR(10) ,
		ERROR_CODE NUMERIC(1,0) ,
		ERROR_MSG NVARCHAR(MAX)
	);
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_LOCATION_CODES')
    ALTER TABLE STG_LOCATION_CODES ADD CONSTRAINT STG_LOCATION_CODES_PK PRIMARY KEY(LOCATION_CODES_ID);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go