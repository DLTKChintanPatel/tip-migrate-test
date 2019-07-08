/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/08/2019
    versions: WEB
      issue: 
       desc: Add business unit column into STG_ASL_STATUS table
    New Fields: BUSINESS_UNIT
*/

ALTER TABLE STG_ASL_STATUS ADD BUSINESS_UNIT VARCHAR2(3 CHAR);
