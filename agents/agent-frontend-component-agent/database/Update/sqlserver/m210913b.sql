/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-2291
       desc: Adding menu item entries for CM parents
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210913b'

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
    
    select @cnt = count(1) from ac_menu_web where menu_id = 1130;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1130,'CM',1,0,'M','','Process');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1131;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1131,'CM',9,0,'M','','Reports');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1132;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1132,'CM',20,0,'M','','Administration');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1133;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1133,'CM',21,1132,'S','','Code Maintenance');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1134;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1134,'CM',40,1132,'S','','General');
    End;

    select @cnt = count(1) from ac_menu_web where menu_id = 1135;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1135,'CM',60,1132,'S','','Module Setup');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
