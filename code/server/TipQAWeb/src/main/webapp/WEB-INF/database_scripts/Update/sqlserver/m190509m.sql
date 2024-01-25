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

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509m'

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
 if Not exists (select * from AC_MENU where MENU_ID = 1012)
  INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1012, 'MD', 46, 0, 0, 953, 'F', 'frmProgramToPlanAprovalRelation', 'PROGRAM_TO_PLAN_APPROVAL_RELATION', 0, 'F', 'ALL', 'T', 'F');

 if Not exists (select * from AC_MENU where MENU_ID = 1013)
  INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1013, 'MD', 47, 0, 0, 953, 'F', 'frmProjectToPlanApprovalRelation', 'PROJECT_TO_PLAN_APPROVAL_RELATION', 0, 'F', 'ALL', 'T', 'F');

 if Not exists (select * from AC_MENU where MENU_ID = 1014)
  INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1014, 'MD', 48, 0, 0, 953, 'F', 'frmPlanningApprovalType', 'PLANNING_APPROVAL_TYPE', 0, 'F', 'ALL', 'T', 'F');

 if Not exists (select * from AC_MENU where MENU_ID = 1016)
  INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1016, 'MD', 49, 0, 0, 953, 'F', 'frmPlanningType', 'PLANNING_TYPE', 0, 'F', 'ALL', 'T', 'F');

 if Not exists (select * from AC_MENU where MENU_ID = 1017)
  INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1017, 'MD', 50, 0, 0, 953, 'F', 'frmManufacturingPlan', 'MANUFACTURING_PLAN', 0, 'F', 'ALL', 'T', 'F');
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
