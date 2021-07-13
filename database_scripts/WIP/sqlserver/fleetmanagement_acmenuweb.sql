/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/13/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Adding menu item entry for Fleet Management Feature in SN Module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'fleetmanagement_acmenuweb'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

    select @cnt = count(1) from ac_menu_web where menu_id = 1127;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc)
        values (1127, 'SN', 116, 5, 'F', 'frmSnLogEvents', 'Log Events');
    End;

	SELECT @CNT = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1128;
    IF @CNT < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1128, 'SN', 117, 214, 'F', 'frmSnEvents', 'Events');
    End;

    SELECT @CNT = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1129;
    IF @CNT < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1129, 'SN', 118, 0, 'M', '', 'Reports');
    End;

    SELECT @CNT = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1130;
    IF @CNT < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1130, 'SN', 119, 1129, 'F', 'frmMTBFReporting', 'MTBF Reporting');
    End;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
