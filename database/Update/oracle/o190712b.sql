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

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190712b';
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
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_CUSTOMER_PARTS ADD AUTO_GEN_SERIAL_NUMBER VARCHAR2(1 CHAR) DEFAULT ''O''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_CUSTOMER_PARTS ADD SERIAL_NUMBER_UNIQUENESS VARCHAR2(1 CHAR) DEFAULT ''P''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_CUSTOMER_PARTS ADD AUTO_ASSIGN_SERIAL VARCHAR2(1 CHAR) DEFAULT ''F''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_CUSTOMER_PARTS ADD STARTING_SERIAL_NUMBER VARCHAR2(40 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_CUSTOMER_PARTS ADD ENDING_SERIAL_NUMBER VARCHAR2(40 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_CUSTOMER_PARTS ADD LAST_SERIAL_NUMBER_USED VARCHAR2(40 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_CUSTOMER_PARTS ADD PATTERN_NUMBER VARCHAR2(40 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_CUSTOMER_PARTS ADD PART_FAMILY VARCHAR2(50 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_PWADMIN ADD ALLOW_AUTO_CUST_SN_ASSIGN VARCHAR2(1 CHAR) DEFAULT ''F''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1019, ''MD'', 1, 0, 0, 964, ''T'', ''tsGCustGeneral'', ''General Tab'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1019)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1020, ''MD'', 2, 0, 0, 964, ''T'', ''tsGCustAddress'', ''Address Tab'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1020)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1021, ''MD'', 3, 0, 0, 964, ''T'', ''tsGCustContact'', ''Contact Tab'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1021)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU ( MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1022, ''MD'', 4, 0, 0, 964, ''T'', ''tsGCustPartRel'', ''Part Relation Tab'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1022)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1019, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = ''MD'' AND MENU_ID = 964 AND NOT EXISTS (SELECT 1 FROM AC_MODULE_ACCESS WHERE MENU_ID = 1019)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1020, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = ''MD'' AND MENU_ID = 964 AND NOT EXISTS (SELECT 1 FROM AC_MODULE_ACCESS WHERE MENU_ID = 1020)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1021, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = ''MD'' AND MENU_ID = 964 AND NOT EXISTS (SELECT 1 FROM AC_MODULE_ACCESS WHERE MENU_ID = 1021)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1022, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MODULE_TYPE = ''MD'' AND MENU_ID = 964 AND NOT EXISTS (SELECT 1 FROM AC_MODULE_ACCESS WHERE MENU_ID = 1022)';
	  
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