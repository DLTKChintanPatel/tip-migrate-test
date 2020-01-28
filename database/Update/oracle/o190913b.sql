/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/13/2019
    versions: WEB
      issue: 
       desc: Cleanup AC_MENU_WEB entries
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_record_exists number := 0;
BEGIN
  filename := 'o190913b';
  res := update_begin_step(filename, '10.0.0.05');
  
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
		Execute Immediate
		'DELETE FROM AC_MENU_WEB WHERE MENU_ID = 390';

		Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1057;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1057, ''CA'', 64, 182, ''T'', ''tsApprovalGroupRelations'', ''APPROVAL_GROUP_RELATIONS'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1058;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1058, ''CA'', 65, 182, ''T'', ''tsCategoryCodeRelations'', ''CATEGORY_CODE_RELATIONS'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1059;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1059, ''CA'', 66, 182, ''T'', ''tsCauseCodeRelations'', ''CAUSE_CODE_RELATIONS'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1060;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1060, ''CA'', 67, 182, ''T'', ''tsCorrectActionRelations'', ''CORRECTIVE_ACTION_RELATIONS'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1061;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1061, ''CA'', 68, 182, ''T'', ''tsDefectLocationRelations'', ''DEFECT_LOCATION_RELATIONS'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1062;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1062, ''CA'', 69, 182, ''T'', ''tsFactoryCodeRelations'', ''FACTORY_CODE_RELATIONS'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1063;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1063, ''CA'', 70, 182, ''T'', ''tsProcessCodeRelations'', ''PROCESS_CODE_RELATIONS'')';
    end if;
    
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1064;
    if (v_record_exists = 0) then
    	Execute Immediate 'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1064, ''CA'', 71, 182, ''T'', ''tsStandardTextRelations'', ''STANDARD_TEXT_RELATIONS'')';
    end if;
    
    Execute Immediate 
    'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) SELECT MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC FROM AC_MENU WHERE MENU_ID = 208';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1057, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 161';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1058, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 537';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1059, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 301';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1060, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 311';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1061, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 783';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1062, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 750';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1063, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 748';

		Execute Immediate
		'INSERT INTO AC_MODULE_ACCESS (SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT) SELECT SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, 0, 1064, BUSINESS_UNIT FROM AC_MODULE_ACCESS WHERE MENU_ID = 312';

		Execute Immediate
		'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = REPLACE(MENU_ITEM_DESC, ''&'', '''')';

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