/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: paul k
       date: 07/09/2020
   versions: 10.0.0.14
      issue: TWJ-450
       desc: Adding menu item entries for CH reports
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200709b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
    
    select @cnt = count(1) from ac_menu_web where menu_id = 504;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc) values (504, 'CH', 10, 0, 'M', null, 'Reports');
    End;
    
    select @cnt = count(1) from ac_menu_web where menu_id = 587;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc) values (587, 'CH', 11, 504, 'F', 'frmChStandardLetterRpt', 'CH Letter');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 547;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc) values (547, 'CH', 12, 504, 'F', 'frmChListingRpt', 'CH Listing');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 550;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc) values (550, 'CH', 14, 504, 'F', 'frmChParetoRpt', 'CH Pareto');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 568;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc) values (568, 'CH', 15, 504, 'F', 'frmChRelaChToCaRpt', 'CH to CA Relation');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 551;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc) values (551, 'CH', 16, 504, 'F', 'frmChRelaChToNcRpt', 'CH to NC Relation');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go