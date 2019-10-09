/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Badri for Enosis
       date: 10/09/2019
    versions: 10.0.0.06
      issue: TQ-656
       desc: Add Asset Family Option
*/

	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
if Not exists (select * from AC_MENU_WEB where MENU_ID = 1036) 
	  INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (754, 'GT', 98, 475, 'F', 'frmGtToolFamily', 'TOOL_FAMILY'); 

Insert Into SQL_UPDATE values ('o191009a', '10.0.0.06', SYSDATE, SYSDATE);


