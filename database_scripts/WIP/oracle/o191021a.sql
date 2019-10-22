/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 21/10/2019
   versions: WEB
      issue: TQ-1195
       desc: Add MENU in CA Reports
 New Fields: CA_RESPONSE_PENDING
*/

INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
VALUES (116,'CA',16,112,'F','frmCaRespPendRpt','CA &Response Pending');