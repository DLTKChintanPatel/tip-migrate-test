/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add new menu item entries. 
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190509m';
  res := update_begin_step(filename, '7.10.9');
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
	  'INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1012, ''MD'', 46, 0, 0, 953, ''F'', ''frmProgramToPlanAprovalRelation'', ''PROGRAM_TO_PLAN_APPROVAL_RELATION'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1012)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1013, ''MD'', 47, 0, 0, 953, ''F'', ''frmProjectToPlanApprovalRelation'', ''PROJECT_TO_PLAN_APPROVAL_RELATION'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1013)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1014, ''MD'', 48, 0, 0, 953, ''F'', ''frmPlanningApprovalType'', ''PLANNING_APPROVAL_TYPE'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1014)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1016, ''MD'', 49, 0, 0, 953, ''F'', ''frmPlanningType'', ''PLANNING_TYPE'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1016)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1017, ''MD'', 50, 0, 0, 953, ''F'', ''frmManufacturingPlan'', ''MANUFACTURING_PLAN'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1017)';
	  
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
SHOW ERRORS;