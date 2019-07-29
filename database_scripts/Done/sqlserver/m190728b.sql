/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/28/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add new menu item for Notification Templates
*/

INSERT INTO AC_MENU (MENU_ID,MODULE_TYPE,MODULE_SEQ,MENU_COLUMN,MENU_ROW,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC,MENU_SUB_LVL,SHOW_MODAL,SUBTYPE,MASTER_BU,PORTAL_SYSTEM)
VALUES (1028,'NC',85,3,50,372,'F','frmNotificationTemplate','NOTIFICATION_TEMPLATE',1,'F','ALL','F','F');

Insert Into SQL_UPDATE values ('m190728b', '7.10.10', GETDATE(), GETDATE());
