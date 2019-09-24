/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/16/2019
    versions: WEB
      issue: 
       desc: Change Job Type back to Job Code
*/

UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = 'Job Code' WHERE MENU_ID = 619;

Insert Into SQL_UPDATE values ('o190916a', '10.0.0.05', SYSDATE, SYSDATE);
   