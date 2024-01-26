/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-2291
       desc: Adding menu item entries for CM menu items
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210913c'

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
    
    select @cnt = count(1) from ac_menu_web where menu_id = 1136;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1136,'CM',2,1130,'F','frmCmProcess','CHANGE_MANAGEMENT');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1137;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1137,'CM',22,1133,'F','frmChangeClassification','CHANGE_CLASSIFICATION');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1138;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1138,'CM',23,1133,'F','frmChangeDisposition','CHANGE_DISPOSITION');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1139;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1139,'CM',24,1133,'F','frmChangePriority','CHANGE_PRIORITY');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1140;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1140,'CM',41,1134,'F','frmCmEscalation','ESCALATION');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1141;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1141,'CM',42,1134,'F','frmCmTaskPlanTemplate','TASK_PLAN_TEMPLATE');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1142;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1142,'CM',43,1134,'F','frmVoidCm','VOID_CM');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1143;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1143,'CM',61,1135,'F','frmCmProcessReportType','CM_PROCESS_REPORT_TYPE');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1144;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1144,'CM',62,1135,'F','frmCmType','CM_TYPE');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
