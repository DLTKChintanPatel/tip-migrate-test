/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 08/06/2019
   versions: WEB
      issue: 37452
       desc: Add new menu for MD Work Order Menu Item
 New Fields:  
*/

INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1032, 'MD', 46, 0, 0, 953, 'F', 'frmWorkOrder', 'WORK_ORDER', 0, 'F', 'ALL', 'T', 'F');

Insert Into SQL_UPDATE values ('m190806d', '7.10.10', GETDATE(), GETDATE());
