/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/17/2019
    versions: 7.10.10
      issue: 35655
       desc: Insert new menu items for Export License tabs and Export Classification
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190718c'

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
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1023)
		INSERT INTO AC_MENU (MENU_ID,MODULE_TYPE,MODULE_SEQ,MENU_COLUMN,MENU_ROW,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC,MENU_SUB_LVL,SHOW_MODAL,SUBTYPE,MASTER_BU,PORTAL_SYSTEM) VALUES (1023,'AC',63,0,0,330,'F','frmExportClassification','EXPORT_CLASSIFICATION',0,'F','ALL','T','F');
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1024)
		INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1024, 'AC', 64, 0, 0, 746, 'T', 'tsExportLicense', 'EXPORT_LICENSE', 0, 'F', 'ALL', 'T', 'F' );
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1025)
		INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1025, 'AC', 65, 0, 0, 746, 'T', 'tsPartNumber', 'PART_NUMBER_RELATION', 0, 'F', 'ALL', 'T', 'F' );
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1026)
		INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1026, 'AC', 66, 0, 0, 746, 'T', 'tsLoginID', 'LOGIN_ID_RELATION', 0, 'F', 'ALL', 'T', 'F' );
	if Not exists (select * from dbo.AC_MENU where MENU_ID = 1027)
		INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1027, 'AC', 67, 0, 0, 746, 'T', 'tsCountryCode', 'COUNTRY_CODE_REL', 0, 'F', 'ALL', 'T', 'F' );

	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190718c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	if Not exists (select * from AC_MODULE_ACCESS where MODULE_TYPE = 'AC' AND AC_GTSN = 0 AND MENU_ID = 1024)
	 INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1024, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = 'AC' AND MENU_ID = 746; 
	if Not exists (select * from AC_MODULE_ACCESS where MODULE_TYPE = 'AC' AND AC_GTSN = 0 AND MENU_ID = 1025)
	 INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1025, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = 'AC' AND MENU_ID = 746;
	if Not exists (select * from AC_MODULE_ACCESS where MODULE_TYPE = 'AC' AND AC_GTSN = 0 AND MENU_ID = 1026)
	 INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1026, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = 'AC' AND MENU_ID = 746;
	if Not exists (select * from AC_MODULE_ACCESS where MODULE_TYPE = 'AC' AND AC_GTSN = 0 AND MENU_ID = 1027)
	 INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1027, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = 'AC' AND MENU_ID = 746;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
