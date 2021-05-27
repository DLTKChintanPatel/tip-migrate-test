/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 05/04/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add menu items for RSK
	 author: Selva
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
DECLARE @menu_id int
DECLARE @menu_seq int
DECLARE @process_menu_id int
DECLARE @reports_menu_id int
DECLARE @admin_menu_id int
DECLARE @code_maint_menu_id int
DECLARE @general_menu_id int
DECLARE @module_setup_menu_id int

select @filename = 'm210519f'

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

    set @menu_id = 1098;
    set @menu_seq = 103;

    set @process_menu_id = @menu_id;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@@menu_id, 'RSK', @menu_seq, 0, 'M', '', 'PROCESS');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM,MENU_ITEM_DESC)
         VALUES
        (@@menu_id, 'RSK', @menu_seq, @process_menu_id, 'F', 'frmRskProcess', 'RISK_MANAGEMENT');
    End;

	set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

	set @reports_menu_id = @menu_id;

	select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, 0, 'M', '', 'REPORTS');
    End;

	set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

	select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, @reports_menu_id, 'F', 'frmRiskTracking', 'RISK_TRACKING');
    End;


    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    set @admin_menu_id = @menu_id;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, 0, 'M', '', 'ADMINISTRATION');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    set @code_maint_menu_id = @menu_id;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, @admin_menu_id, 'M', '', 'CODE_MAINTENANCE');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, @code_maint_menu_id, 'F', 'frmRskPotentialAreasOfImpact', 'POTENTIAL_AREAS_OF_IMPACT');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    set @general_menu_id = @menu_id;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, 0, 'M', '', 'GENERAL');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, @general_menu_id, 'F', 'frmRskEscalation', 'ESCALATION');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, @general_menu_id, 'F', 'frmRskVoid', 'VOID_RSK');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    set @module_setup_menu_id = @menu_id;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, 0, 'M', '', 'MODULE_SETUP');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, @module_setup_menu_id, 'F', 'frmRskProcessReportType', 'RSK_PROCESS_REPORT_TYPE');
    End;

    set @menu_id = @menu_id + 1;
    set @menu_seq = @menu_seq + 1;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = @menu_id;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES
        (@menu_id, 'RSK', @menu_seq, @module_setup_menu_id, 'F', 'frmRskType', 'RSK_TYPE');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end
go