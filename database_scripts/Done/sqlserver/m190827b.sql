/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 08/27/2019
    versions: WEB
      issue: 36849
       desc: Add Popup Setup menu option
*/

INSERT INTO AC_MENU (MENU_ID,MODULE_TYPE,MODULE_SEQ,MENU_COLUMN,MENU_ROW,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC,MENU_SUB_LVL,SHOW_MODAL,SUBTYPE,MASTER_BU,PORTAL_SYSTEM) VALUES (1033,'MD',47,0,0,953,'F','frmGDllCodesMaint','POPUP_SETUP',0,'F','ALL','T','F');

Insert Into SQL_UPDATE values ('m190827b', '7.10.11', GETDATE(), GETDATE());
