/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Jahirul Islam
       date: 11/06/2019
   versions: 7.10.9
      issue: TQ-109
       desc: Add new staging table for CUSTOMER, CUSTOMER_SITES, CUSTOMER_SITE_CONTACTS
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190611a'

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
  if Not exists (select * from sysobjects where name = 'STG_CUSTOMER')
    CREATE TABLE STG_CUSTOMER(
	  CUSTOMER_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  CUSTOMER_NUMBER nvarchar(30) NOT NULL,
	  CUSTOMER_NAME nvarchar(80) NOT NULL,
	  HOST_CUSTOMER_ID nvarchar(20) NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(max),
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  HOST_LAST_IMPORT_DATE DATETIME default getdate() not null,
	  HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION nvarchar(10)
	);
	
  if Not exists (select * from sysobjects where name = 'STG_CUSTOMER_SITES')
    CREATE TABLE STG_CUSTOMER_SITES (
	  CUSTOMER_SITES_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  CUSTOMER_NUMBER nvarchar(30) NOT NULL,
	  HOST_ADDRESS_ID nvarchar(20) NOT NULL,
	  ADDRESS1 nvarchar(240),
	  ADDRESS2 nvarchar(240),
	  ADDRESS3 nvarchar(240),
	  ADDRESS4 nvarchar(240),
	  CITY nvarchar(60),
	  STATE nvarchar(60),
	  COUNTY nvarchar(60),
	  PROVINCE nvarchar(60),
	  COUNTRY nvarchar(60),
	  POSTAL_CODE nvarchar(60),
	  LOCATION nvarchar(20),
	  PHONE_NUMBER nvarchar(25),
	  FAX_NUMBER nvarchar(25),
	  EMAIL_ADDRESS nvarchar(240),
	  INSTITUTION nvarchar(40),
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  USE_FOR_COMPLAINT_REPORT nvarchar(1) DEFAULT ('F') NOT NULL,
	  ADDRESS5 nvarchar(240),
	  ADDRESS6 nvarchar(240),
	  CUSTOMER_NAME_2 nvarchar(80),
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(max)
	);
	
  if Not exists (select * from sysobjects where name = 'STG_CUSTOMER_SITE_CONTACTS')
    CREATE TABLE STG_CUSTOMER_SITE_CONTACTS (
	  CUSTOMER_SITE_CONTACTS_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  CUSTOMER_NUMBER nvarchar(30) NOT NULL,
	  HOST_ADDRESS_ID nvarchar(20) NOT NULL,
	  HOST_CONTACT_ID nvarchar(20) NOT NULL,
	  LAST_NAME nvarchar(50) NOT NULL,
	  FIRST_NAME nvarchar(40),
	  PHONE_NUMBER nvarchar(25),
	  FAX_NUMBER nvarchar(25),
	  EMAIL_ADDRESS nvarchar(240),
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(max)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190611a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_CUSTOMER')
    ALTER TABLE STG_CUSTOMER ADD CONSTRAINT STG_CUSTOMER_PK PRIMARY KEY (CUSTOMER_ID);
	
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_CUSTOMER_SITES')
    ALTER TABLE STG_CUSTOMER_SITES ADD CONSTRAINT STG_CUSTOMER_SITES_PK PRIMARY KEY (CUSTOMER_SITES_ID);
	
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_CUSTOMER_SITE_CONTACTS')
    ALTER TABLE STG_CUSTOMER_SITE_CONTACTS ADD CONSTRAINT STG_CUSTOMER_SITE_CONTACTS_PK PRIMARY KEY (CUSTOMER_SITE_CONTACTS_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
