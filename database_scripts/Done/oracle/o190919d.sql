/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/19/2019
    versions: WEB
      issue: 
       desc: Add Supplier to TCM
*/

ALTER TABLE TCM_INVENTORY ADD SUPPLIER VARCHAR2(30 CHAR);
ALTER TABLE TCM_INVENTORY_HIST ADD SUPPLIER VARCHAR2(30 CHAR);

Insert Into SQL_UPDATE values ('o190919d', '10.0.0.06', SYSDATE, SYSDATE);
