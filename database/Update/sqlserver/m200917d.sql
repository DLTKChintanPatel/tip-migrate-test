/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/17/2020
   versions: 10.0.0.15
      issue: TWJ-774
       desc: Adding menu item entry for APQ Task Plan Template, ADV. Product Quality, APQ Tracking, APQ PROCESS REPORT TYPE, APQ Type
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200917d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
    
    select @cnt = count(1) from ac_menu_web where menu_id = 1085;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc) 
        values (1085, 'APQ', 42, 1079, 'F', 'frmApqTaskPlanTemplates', 'Task Plan Template');
    End;
	
	SELECT @CNT = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1086;
    IF @CNT < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1086, 'APQ', 2, 1075, 'F', 'frmApqProcess', 'Adv. Product Quality');
    End;
    
    SELECT @CNT = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1087;
    IF @CNT < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1087, 'APQ', 12, 1076, 'F', 'frmApqTracking', 'APQ Tracking');
    End;
    
    SELECT @CNT = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1088;
    IF @CNT < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1088, 'APQ', 61, 1080, 'F', 'frmApqPrcessReport', 'APQ Process Report Type');
    End;
    
    SELECT @CNT = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1089;
    IF @CNT < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1089, 'APQ', 62, 1080, 'F', 'frmApqType', 'APQ Type');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
