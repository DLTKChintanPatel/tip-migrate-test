/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 20/06/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table: STG_PO_LINE_ITEM_CLAUSE
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190620d'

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
  if Not exists (select * from sysobjects where name = 'STG_PO_LINE_ITEM_CLAUSE')
    CREATE TABLE STG_PO_LINE_ITEM_CLAUSE(
	  PO_LINE_ITEM_CLAUSE_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  PO_NUMBER NVARCHAR(20) NOT NULL,
	  PO_LINE NUMERIC(10,0) NOT NULL,
	  CLAUSE_CODE NVARCHAR(20) ,
	  CLAUSE_DESC NVARCHAR(100),
	  CLAUSE_MTSN NUMERIC(10,0),
	  RELEASE_NUM NUMERIC(10,0) NOT NULL,
	  SHIPMENT_NUM NUMERIC(10,0) NOT NULL,
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  ERROR_CODE NUMERIC(1,0) ,
	  ERROR_MSG NVARCHAR(MAX) ,
	  HOST_MRP_TYPE NVARCHAR(12) ,
	  HOST_ORGANIZATION NVARCHAR(10) ,
	  HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL,
	  HOST_LAST_MODIFIED_DATE DATETIME
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190620d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_PO_LINE_ITEM_CLAUSE')
    ALTER TABLE STG_PO_LINE_ITEM_CLAUSE ADD CONSTRAINT STG_PO_LINE_ITEM_CLAUSE_PK PRIMARY KEY(PO_LINE_ITEM_CLAUSE_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
