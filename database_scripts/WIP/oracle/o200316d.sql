/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 03/16/2020
   versions: 10.0.0.11
      issue: 39743
       desc: Removing Commodity Code from NC mega menu
*/

delete from AC_MENU_WEB where MENU_ITEM = 'frmGCommCode' and MODULE_TYPE = 'NC';