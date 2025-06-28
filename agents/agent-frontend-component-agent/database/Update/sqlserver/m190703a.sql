/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/03/2019
   versions: WEB
      issue: 
       desc: Create staging table for Work Order Customer interface
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190703a'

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
  if Not exists (select * from sysobjects where name = 'STG_WORK_ORDER_CUSTOMER')
    CREATE TABLE STG_WORK_ORDER_CUSTOMER (
	  WORK_ORDER_CUSTOMER_ID numeric(10,0) identity(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  WORK_ORDER nvarchar(240),
	  CUSTOMER_ID nvarchar(30),
	  R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
	  TRANS_TYPE nvarchar(1) DEFAULT 'A' NOT NULL,
	  HOST_LAST_MODIFIED_DATE datetime,
	  HOST_LAST_IMPORT_DATE datetime default getdate() not null,
	  HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION nvarchar(10),
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(MAX)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190703a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_WORK_ORDER_CUSTOMER')
    ALTER TABLE STG_WORK_ORDER_CUSTOMER ADD CONSTRAINT STG_WORK_ORDER_CUSTOMER_PK PRIMARY KEY (WORK_ORDER_CUSTOMER_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
