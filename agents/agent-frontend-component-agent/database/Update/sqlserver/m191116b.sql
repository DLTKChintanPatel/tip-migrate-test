/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/16/2019
   versions: 10.0.0.07
      issue: NA
       desc: Control for allowing access to sn notification template management, WR 38440
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191116b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	if Not exists (select * from ac_menu_web where menu_id = 1066)
	 insert into ac_menu_web (
		menu_id, 
		module_type, 
		module_seq, 
		parent_menu_id, 
		menu_type, 
		menu_item, 
		menu_item_desc
	) values (
		1066, 
		'SN', 
		70, 
		482, 
		'F', 
		'frmNotificationTemplate', 
		'Notification Template'
	);
	
	execute update_end_step @p_update_filename = @filename;
end
go


