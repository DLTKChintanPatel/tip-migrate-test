/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/24/2019
   versions: WEB
      issue: 
       desc: Insert menu items into AC_MENU_WEB from AC_MENU which is not exists in AC_MENU_WEB
			 Please skip the script execution if you don't need to insert menu items into AC_MENU_WEB
*/

INSERT INTO AC_MENU_WEB
SELECT AC_MENU.MENU_ID, AC_MENU.MODULE_TYPE, AC_MENU.MODULE_SEQ, AC_MENU.PARENT_MENU_ID, AC_MENU.MENU_TYPE, AC_MENU.MENU_ITEM, AC_MENU.MENU_ITEM_DESC FROM AC_MENU
LEFT JOIN AC_MENU_WEB
ON AC_MENU.MENU_ID = AC_MENU_WEB.MENU_ID
WHERE AC_MENU_WEB.MENU_ID IS NULL