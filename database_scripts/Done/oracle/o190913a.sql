/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/13/2019
    versions: WEB
      issue: 
       desc: Add Clone Data menu option
*/

INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1056, 'AC', 68, 326, 'F', 'frmCloneData', 'CLONE_DATA');  

Insert Into SQL_UPDATE values ('o190913a', '10.0.0.05', SYSDATE, SYSDATE);
   