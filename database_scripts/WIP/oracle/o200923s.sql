/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Chintan
       date: 09/23/2020
   versions: WEB
      issue: TWJ-1058
       desc: Insert query for GT Escalation in menu item access.
*/


INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1090, 'GT', 100, 476, 'F', 'frmGtEscalation', 'ESCALATION'); 


