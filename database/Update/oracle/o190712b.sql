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
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  v_table_exists number := 0;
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

	  Select count(*) into v_table_exists
			from user_tables
			where upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'AUTO_GEN_SERIAL_NUMBER'
		  and upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  if (v_column_exists = 0 AND v_table_exists > 0) then
		  execute immediate 'ALTER TABLE G_CUSTOMER_PARTS ADD AUTO_GEN_SERIAL_NUMBER VARCHAR2(1 CHAR) DEFAULT ''O''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SERIAL_NUMBER_UNIQUENESS'
		  and upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  if (v_column_exists = 0 AND v_table_exists > 0) then
		  execute immediate 'ALTER TABLE G_CUSTOMER_PARTS ADD SERIAL_NUMBER_UNIQUENESS VARCHAR2(1 CHAR) DEFAULT ''P''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'AUTO_ASSIGN_SERIAL'
		  and upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  if (v_column_exists = 0 AND v_table_exists > 0) then
		  execute immediate 'ALTER TABLE G_CUSTOMER_PARTS ADD AUTO_ASSIGN_SERIAL VARCHAR2(1 CHAR) DEFAULT ''F''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'STARTING_SERIAL_NUMBER'
		  and upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  if (v_column_exists = 0 AND v_table_exists > 0) then
		  execute immediate 'ALTER TABLE G_CUSTOMER_PARTS ADD STARTING_SERIAL_NUMBER VARCHAR2(40 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ENDING_SERIAL_NUMBER'
		  and upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  if (v_column_exists = 0 AND v_table_exists > 0) then
		  execute immediate 'ALTER TABLE G_CUSTOMER_PARTS ADD ENDING_SERIAL_NUMBER VARCHAR2(40 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'LAST_SERIAL_NUMBER_USED'
		  and upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  if (v_column_exists = 0 AND v_table_exists > 0) then
		  execute immediate 'ALTER TABLE G_CUSTOMER_PARTS ADD LAST_SERIAL_NUMBER_USED VARCHAR2(40 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PATTERN_NUMBER'
		  and upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  if (v_column_exists = 0 AND v_table_exists > 0) then
		  execute immediate 'ALTER TABLE G_CUSTOMER_PARTS ADD PATTERN_NUMBER VARCHAR2(40 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PART_FAMILY'
		  and upper(table_name) = 'G_CUSTOMER_PARTS';
	  
	  if (v_column_exists = 0 AND v_table_exists > 0) then
		  execute immediate 'ALTER TABLE G_CUSTOMER_PARTS ADD PART_FAMILY VARCHAR2(50 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALLOW_AUTO_CUST_SN_ASSIGN'
		  and upper(table_name) = 'SN_PWADMIN';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SN_PWADMIN ADD ALLOW_AUTO_CUST_SN_ASSIGN VARCHAR2(1 CHAR) DEFAULT ''F''';
	  end if;
	  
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