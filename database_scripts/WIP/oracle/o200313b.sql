/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Travis Bemann
       date: 3/13/2020
   versions: 10.0.0.07
      issue: 39006
       desc: Missing fields to add to TM_PERSONNEL_AUDIT table
*/

ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_MRP_TYPE VARCHAR2(12 CHAR) NULL;
ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_ORGANIZATION VARCHAR2(10 CHAR) NULL;
ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_LAST_IMPORT_DATE DATE NULL;