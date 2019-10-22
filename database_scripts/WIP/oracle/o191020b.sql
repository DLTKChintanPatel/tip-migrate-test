/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 20/10/2019
   versions: WEB
      issue: TQ-1197
       desc: Add MENU in CA Reports
 New Fields: CA_TO_NC_RELATION
*/

INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
VALUES (383,'CA',19,112,'F','frmCaRelaCaToNcRpt','CA to &NC Relation');