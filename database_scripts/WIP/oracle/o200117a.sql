/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/17/2020
    versions: WEB
      issue: 1804
       desc: Set Default value for HOST_MRP_TYPE column
*/

ALTER TABLE STG_VENDOR MODIFY HOST_MRP_TYPE VARCHAR2(12) DEFAULT 'TIPQA' NOT NULL;

ALTER TABLE STG_PROJECT MODIFY HOST_MRP_TYPE VARCHAR2(12) DEFAULT 'TIPQA' NOT NULL;