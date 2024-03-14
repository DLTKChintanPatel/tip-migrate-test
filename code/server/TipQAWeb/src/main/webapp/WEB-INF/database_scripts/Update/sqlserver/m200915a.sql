/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/15/2020
   versions: 10.0.0.15
      issue: TWJ-774
       desc: Adding menu item entries for APQ parents
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200915a'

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
    
    select @cnt = count(1) from ac_menu_web where menu_id = 1075;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1075,'APQ',1,0,'M','','Process');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1076;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1076,'APQ',9,0,'M','','Reports');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1077;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1077,'APQ',20,0,'M','','Administration');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1078;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1078,'APQ',21,1077,'S','','Code Maintenance');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1079;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1079,'APQ',40,1077,'S','','General');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1080;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1080,'APQ',60,1077,'S','','Module Setup');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
