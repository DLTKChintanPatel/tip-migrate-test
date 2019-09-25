/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/28/2019
    versions: WEB
      issue: 
       desc: Add RI Warning menu option
*/

INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) 
VALUES (36,'RI',10,0,'M','','Reports');

INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
VALUES (1034,'RI',99,36,'F','frmRiWarning','RI Warning');

Insert Into SQL_UPDATE values ('o190929b', '10.0.0.06', SYSDATE, SYSDATE);
