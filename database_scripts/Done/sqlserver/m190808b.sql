/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/08/2019
   versions: WEB
      issue: 
       desc: Change ORGANIZATION_ID to be nullable
 New Fields: 
*/

ALTER TABLE STG_OPERATION ALTER COLUMN ORGANIZATION_ID nvarchar(10) NULL;

Insert Into SQL_UPDATE values ('m190808b', '7.10.10', GETDATE(), GETDATE());
