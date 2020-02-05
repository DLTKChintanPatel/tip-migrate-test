/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/09/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table for VENDOR
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190609e'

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
  if Not exists (select * from sysobjects where name = 'STG_VENDOR')
    CREATE TABLE STG_VENDOR (
	  VENDOR_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  V_NUMBER NVARCHAR(30) NOT NULL,
	  V_NAME NVARCHAR(80),
	  PO_YR_TO_DATE_AMT NUMERIC(15,4),
	  PYMNT_YR_TO_DATE_AMT NUMERIC(15,4),
	  PREVS_YR_PO_TOTAL_AMT NUMERIC(15,4),
	  PARENT_V_NUMBER NVARCHAR(30),
	  SUBTIER_TYPE NVARCHAR(1) DEFAULT 'P' NOT NULL,
	  V_TYPE NVARCHAR(25),
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  ERROR_CODE NUMERIC(1,0),
	  ERROR_MSG NVARCHAR(MAX),
	  HOST_MRP_TYPE NVARCHAR(12),
	  HOST_ORGANIZATION NVARCHAR(10),
	  HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL,
	  HOST_LAST_MODIFIED_DATE DATETIME
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190609e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_VENDOR')
    ALTER TABLE STG_VENDOR ADD CONSTRAINT STG_VENDOR_PK PRIMARY KEY(VENDOR_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
