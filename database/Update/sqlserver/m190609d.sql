/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/09/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table for VENDOR_SITES
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190609d'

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
  if Not exists (select * from sysobjects where name = 'STG_VENDOR_SITES')
    CREATE TABLE STG_VENDOR_SITES(
	  VENDOR_SITES_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  V_NUMBER NVARCHAR(30) NOT NULL,
	  SITE_CODE NVARCHAR(15) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  ADD1 NVARCHAR(80),
	  ADD2 NVARCHAR(80),
	  ADD3 NVARCHAR(80),
	  CITY NVARCHAR(30),
	  STATE NVARCHAR(2),
	  ZIP NVARCHAR(20),
	  FAX NVARCHAR(32),
	  WWW NVARCHAR(80),
	  PROVINCE NVARCHAR(25),
	  COUNTY NVARCHAR(25),
	  COUNTRY NVARCHAR(30),
	  PHONE NVARCHAR(32),
	  CONTACT1 NVARCHAR(80),
	  CONTACT1_PHONE NVARCHAR(32),
	  CONTACT1_EMAIL NVARCHAR(100),
	  CONTACT2 NVARCHAR(80),
	  CONTACT2_PHONE NVARCHAR(32),
	  CONTACT2_EMAIL NVARCHAR(100),
	  USE_FOR_REPORTS NVARCHAR(1) DEFAULT 'F' NOT NULL,
	  R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
	  ADD4 NVARCHAR(35),
	  ADD5 NVARCHAR(35),
	  ADD6 NVARCHAR(35),
	  V_NAME_2 NVARCHAR(80),
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  ERROR_CODE NUMERIC(1,0),
	  ERROR_MSG NVARCHAR(MAX)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190609d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_VENDOR_SITES')
    ALTER TABLE STG_VENDOR_SITES ADD CONSTRAINT STG_VENDOR_SITES_PK PRIMARY KEY(VENDOR_SITES_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
