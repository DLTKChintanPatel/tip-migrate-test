/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/09/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table for ASL
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190609b'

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
  if Not exists (select * from sysobjects where name = 'STG_ASL')
    CREATE TABLE STG_ASL (
	  ASL_ID NUMERIC(10) IDENTITY (1,1) NOT NULL,
	  SUPPLIER_NUMBER NVARCHAR(30),
	  SITE_CODE NVARCHAR(15) NOT NULL,
	  PART_NUMBER NVARCHAR(50) NOT NULL,
	  SUPPLIER_STATUS NVARCHAR(20) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  ERROR_CODE NUMERIC(1, 0),
	  ERROR_MSG NVARCHAR(MAX),
	  HOST_LAST_IMPORT_DATE DATETIME NULL,
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  HOST_MRP_TYPE NVARCHAR(20)  DEFAULT 'TIPQA' NOT NULL,
	  HOST_ORGANIZATION NVARCHAR(10)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190609b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_ASL')
    ALTER TABLE STG_ASL ADD CONSTRAINT STG_ASL_PK PRIMARY KEY(ASL_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
