/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Travis Bemann
       date: 3/13/2020
   versions: 10.0.0.07
      issue: 39006
       desc: Missing fields to add to TM_PERSONNEL_AUDIT table
*/

ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_MRP_TYPE NVARCHAR(12) NULL;
ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_ORGANIZATION NVARCHAR(10) NULL;
ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_LAST_IMPORT_DATE DATETIME NULL;
GO;
