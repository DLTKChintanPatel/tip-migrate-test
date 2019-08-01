/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: 
       desc: STG_BOM_UPPER make UL_PART_REV nullable
 New Fields: 
*/

ALTER TABLE STG_BOM_UPPER ALTER COLUMN UL_PART_REV NVARCHAR(10) NULL;

Insert Into SQL_UPDATE values ('m190731a', '7.10.10', GETDATE(), GETDATE());
