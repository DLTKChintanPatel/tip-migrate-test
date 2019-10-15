/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/10/2019
   versions: WEB
      issue: TQ-1183
       desc: Add new menu item for NC Report
*/

INSERT INTO dbo.AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
VALUES (382, 'NC', 16, 119, 'F', 'frmNcRelaNcToCaRpt', 'NC to CA &Relation');