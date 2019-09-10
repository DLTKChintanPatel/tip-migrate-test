/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/10/2019
   versions: 7.10.9
      issue: TQ-583
       desc: Update MENU_ITEM_DESC in AC_MENU
 New Fields: 
*/

UPDATE AC_MENU SET MENU_ITEM_DESC = 'TCM_PARAMETERS' WHERE MENU_ID = '1011';