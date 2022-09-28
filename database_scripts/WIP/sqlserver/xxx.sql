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
    
    select @cnt = count(1) from ac_menu_web where menu_id = 1159;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1159,'TCM',16,998,'F','frmHostInventory','HOST_INVENTORY');
    End;

   

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
