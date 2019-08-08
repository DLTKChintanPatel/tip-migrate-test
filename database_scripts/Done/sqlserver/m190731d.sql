/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: 
       desc: Add new menu for DM Notification Templates
 New Fields:  
*/

INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1029, 'DM', 26, 0, 0, 651, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE', 0, 'F', 'ALL', 'T', 'F');

Insert Into SQL_UPDATE values ('m190731d', '7.10.10', GETDATE(), GETDATE());
