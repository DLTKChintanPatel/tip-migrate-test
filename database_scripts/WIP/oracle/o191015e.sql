/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/10/2019
   versions: WEB
      issue: TQ-1188
       desc: Add MENU in CA Reports
 New Fields: CA_TO_AM_RELATION
*/

INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
VALUES (595,'CA',17,112,'F','frmCaRelaCaToAmRpt','CA to &AM Relation');