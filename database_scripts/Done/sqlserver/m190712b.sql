/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 07/11/2019
   versions: 7.10.9
      issue: 36271
       desc: Add additional fields and menu options for Customer Serial Number Automation 
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190712b'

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
	set @ex = dbo.columnExists('G_CUSTOMER_PARTS', 'AUTO_GEN_SERIAL_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_CUSTOMER_PARTS ADD AUTO_GEN_SERIAL_NUMBER NVARCHAR(1) DEFAULT 'O' WITH VALUES;	
	end;
	
	set @ex = dbo.columnExists('G_CUSTOMER_PARTS', 'SERIAL_NUMBER_UNIQUENESS');
	if @ex < 1
	begin
		ALTER TABLE G_CUSTOMER_PARTS ADD SERIAL_NUMBER_UNIQUENESS NVARCHAR(1) DEFAULT 'P' WITH VALUES;	
	end;
	
	set @ex = dbo.columnExists('G_CUSTOMER_PARTS', 'AUTO_ASSIGN_SERIAL');
	if @ex < 1
	begin
		ALTER TABLE G_CUSTOMER_PARTS ADD AUTO_ASSIGN_SERIAL NVARCHAR(1) DEFAULT 'F' WITH VALUES;	
	end;
	
	set @ex = dbo.columnExists('G_CUSTOMER_PARTS', 'STARTING_SERIAL_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_CUSTOMER_PARTS ADD STARTING_SERIAL_NUMBER NVARCHAR(40);	
	end;
	
	set @ex = dbo.columnExists('G_CUSTOMER_PARTS', 'ENDING_SERIAL_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_CUSTOMER_PARTS ADD ENDING_SERIAL_NUMBER NVARCHAR(40);	
	end;
	
	set @ex = dbo.columnExists('G_CUSTOMER_PARTS', 'LAST_SERIAL_NUMBER_USED');
	if @ex < 1
	begin
		ALTER TABLE G_CUSTOMER_PARTS ADD LAST_SERIAL_NUMBER_USED NVARCHAR(40);	
	end;
	
	set @ex = dbo.columnExists('G_CUSTOMER_PARTS', 'PATTERN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_CUSTOMER_PARTS ADD PATTERN_NUMBER NVARCHAR(40);	
	end;
	
	set @ex = dbo.columnExists('G_CUSTOMER_PARTS', 'PART_FAMILY');
	if @ex < 1
	begin
		ALTER TABLE G_CUSTOMER_PARTS ADD PART_FAMILY NVARCHAR(50);	
	end;
	
	
	set @ex = dbo.columnExists('SN_PWADMIN', 'ALLOW_AUTO_CUST_SN_ASSIGN');
	if @ex < 1
	begin
		ALTER TABLE SN_PWADMIN ADD ALLOW_AUTO_CUST_SN_ASSIGN NVARCHAR(1) DEFAULT 'F' WITH VALUES;	
	end;
	
	
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1019)
		INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1019, 'MD', 1, 0, 0, 964, 'T', 'tsGCustGeneral', 'General Tab', 0, 'F', 'ALL', 'T', 'F' );
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1020)
		INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1020, 'MD', 2, 0, 0, 964, 'T', 'tsGCustAddress', 'Address Tab', 0, 'F', 'ALL', 'T', 'F' );
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1021)
		INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1021, 'MD', 3, 0, 0, 964, 'T', 'tsGCustContact', 'Contact Tab', 0, 'F', 'ALL', 'T', 'F' );
	
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1022)
		INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1022, 'MD', 4, 0, 0, 964, 'T', 'tsGCustPartRel', 'Part Relation Tab', 0, 'F', 'ALL', 'T', 'F' );

	INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1019, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = 'MD' AND MENU_ID = 964; 
	INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1020, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = 'MD' AND MENU_ID = 964;
	INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1021, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = 'MD' AND MENU_ID = 964;
	INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1022, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = 'MD' AND MENU_ID = 964;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	
