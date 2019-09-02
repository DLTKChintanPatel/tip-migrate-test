/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/28/2019
    versions: WEB
      issue: 
       desc: Add RI Warning menu option
*/

INSERT INTO AC_MENU (MENU_ID,MODULE_TYPE,MODULE_SEQ,MENU_COLUMN,MENU_ROW,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC,MENU_SUB_LVL,SHOW_MODAL,SUBTYPE,MASTER_BU,PORTAL_SYSTEM)
VALUES (1034,'RI',99,0,0,36,'F','frmRiWarning','RI_WARNING',0,'F','ALL','T','F');

Insert Into SQL_UPDATE values ('m190828a', '7.10.11', GETDATE(), GETDATE());
