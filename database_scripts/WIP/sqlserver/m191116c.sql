-- Control for allowing access to sn notification template management, WR 38440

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