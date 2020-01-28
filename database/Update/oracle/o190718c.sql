/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/17/2019
    versions: 7.10.10
      issue: 35655
       desc: Insert new menu items for Export License tabs and Export Classification
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190718c';
  res := update_begin_step(filename, '7.10.10');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  Select count(*) into v_rocord_exists from AC_MENU where MENU_ID = 1023;
	  if (v_rocord_exists = 0) then
		  Execute Immediate
		  'INSERT INTO AC_MENU (MENU_ID,MODULE_TYPE,MODULE_SEQ,MENU_COLUMN,MENU_ROW,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC,MENU_SUB_LVL,SHOW_MODAL,SUBTYPE,MASTER_BU,PORTAL_SYSTEM) VALUES (1023,''AC'',63,0,0,330,''F'',''frmExportClassification'',''EXPORT_CLASSIFICATION'',0,''F'',''ALL'',''T'',''F'')';
	  end if;

	  Select count(*) into v_rocord_exists from AC_MENU where MENU_ID = 1024;
	  if (v_rocord_exists = 0) then
		  Execute Immediate
		  'INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1024, ''AC'', 64, 0, 0, 746, ''T'', ''tsExportLicense'', ''EXPORT_LICENSE'', 0, ''F'', ''ALL'', ''T'', ''F'' )';
		end if;

		Select count(*) into v_rocord_exists from AC_MENU where MENU_ID = 1025;
	  if (v_rocord_exists = 0) then 
		  Execute Immediate
		  'INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1025, ''AC'', 65, 0, 0, 746, ''T'', ''tsPartNumber'', ''PART_NUMBER_RELATION'', 0, ''F'', ''ALL'', ''T'', ''F'' )';
		end if;

		Select count(*) into v_rocord_exists from AC_MENU where MENU_ID = 1026;
	  if (v_rocord_exists = 0) then
		  Execute Immediate
		  'INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1026, ''AC'', 66, 0, 0, 746, ''T'', ''tsLoginID'', ''LOGIN_ID_RELATION'', 0, ''F'', ''ALL'', ''T'', ''F'' )';
		end if;

		Select count(*) into v_rocord_exists from AC_MENU where MENU_ID = 1027;
	  if (v_rocord_exists = 0) then  
		  Execute Immediate
		  'INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1027, ''AC'', 67, 0, 0, 746, ''T'', ''tsCountryCode'', ''COUNTRY_CODE_REL'', 0, ''F'', ''ALL'', ''T'', ''F'' )';
	  end if;

	  Execute Immediate
	  'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1024, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = ''AC'' AND MENU_ID = 746';
	  
	  Execute Immediate
	  'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1025, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = ''AC'' AND MENU_ID = 746';
	  
	  Execute Immediate
	  'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1026, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = ''AC'' AND MENU_ID = 746';
	  
	  Execute Immediate
	  'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1027, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = ''AC'' AND MENU_ID = 746';
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/
Exit;