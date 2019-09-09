/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/05/2019
   versions: WEB
      issue: 
       desc: Update AC_MENU to add Logged In Users menu item visiblity logic
 New Fields: 
*/


INSERT INTO AC_MENU (MENU_ID,MODULE_TYPE,MODULE_SEQ,MENU_COLUMN,MENU_ROW,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC,MENU_SUB_LVL,SHOW_MODAL,SUBTYPE,MASTER_BU,PORTAL_SYSTEM) VALUES (1035,'AC',17,2,60,326,'F','frmLoggedInUser','LOGGED_IN_USERS',0,'F','ALL','T','F');

Insert Into SQL_UPDATE values ('o190905a', '7.10.11', SYSDATE, SYSDATE);
