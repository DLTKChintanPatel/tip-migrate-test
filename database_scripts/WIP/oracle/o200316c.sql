/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 03/16/2020
   versions: 10.0.0.11
      issue: 39744
       desc: Adding NC Listing to NC Menu Item Access
*/

insert into  AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
values (1070, 'NC', 86, 119, 'F', 'frmNcListingRpt', 'NC_LISTING');