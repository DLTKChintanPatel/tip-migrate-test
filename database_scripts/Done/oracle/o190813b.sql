/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 08/13/2019
   versions: 7.10
      issue: 37166
       desc: Add new column in TCM_INV_STAT table.
*/

ALTER TABLE TCM_INV_STAT ADD ALW_TRANS_ALLOC_LAB_WORK_ONLY VARCHAR2(1 CHAR) DEFAULT 'F' NOT NULL;

Insert Into SQL_UPDATE values ('o190813b', '7.10.10', SYSDATE, SYSDATE);
