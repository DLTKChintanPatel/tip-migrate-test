/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 08/12/2019
   versions: 7.10
      issue: 37166
       desc: Add new column in TCM_PWADMIN table.
*/

ALTER TABLE TCM_PWADMIN ADD ALLOW_TRANS_ALLOC_LAB_WORK VARCHAR2(1 CHAR) DEFAULT 'F' NOT NULL;

Insert Into SQL_UPDATE values ('o190812a', '7.10.10', SYSDATE, SYSDATE);
