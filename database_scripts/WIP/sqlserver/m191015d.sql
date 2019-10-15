/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/10/2019
   versions: WEB
      issue: TQ-1182
       desc: Add MENU in SFE
 New Fields: SFE_WORK_ORDER_PRIORITY
*/

INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
VALUES (864,'SFE',45,828,'F','frmSfeWorkOrderPriority','SFE_WORK_ORDER_PRIORITY');
