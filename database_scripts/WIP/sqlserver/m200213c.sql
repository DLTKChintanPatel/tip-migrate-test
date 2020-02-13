/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/13/2020
   versions: WEB
      issue: 39428
       desc: more stg table changes
*/

ALTER TABLE STG_VENDOR ALTER COLUMN HOST_MRP_TYPE NVARCHAR(20) NOT NULL;

ALTER TABLE STG_PROJECT ALTER COLUMN HOST_MRP_TYPE NVARCHAR(20) NOT NULL;





