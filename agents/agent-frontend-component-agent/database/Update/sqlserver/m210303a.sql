/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 03/03/2021
   versions: 10.0.0.16
      issue: TWJ-3843
       desc: Adding menu item for data segment export
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210303a'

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
    
    select @cnt = count(1) from ac_menu_web where menu_id = 1096;
    if @cnt < 1
    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1096,'SFE',19,858,'F','frmSfeDataSegmentExport','Data Segment Export');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
