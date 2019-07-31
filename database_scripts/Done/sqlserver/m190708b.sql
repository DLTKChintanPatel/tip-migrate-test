/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/08/2019
    versions: WEB
      issue: TQ-256
       desc: Insert new menu item for AC module
*/

INSERT INTO dbo.AC_MENU (MENU_ID,MODULE_TYPE,MODULE_SEQ,MENU_COLUMN,MENU_ROW,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC,MENU_SUB_LVL,SHOW_MODAL,SUBTYPE,MASTER_BU,PORTAL_SYSTEM) VALUES (1018,'AC',62,0,0,487,'T','tsAcBumInterface','INTERFACE_FORM',0,'F','ALL','T','F');
