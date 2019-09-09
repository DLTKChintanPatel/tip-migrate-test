/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/08/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add new menu item for TCM Notification Templates
*/

INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM)
VALUES (1036, 'TCM', 15, 0, 0, 1010, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE', 0, 'F', 'ALL', 'T', 'F');

Insert Into SQL_UPDATE values ('o190908a', '7.10.11', SYSDATE, SYSDATE);
