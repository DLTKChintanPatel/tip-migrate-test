/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Change datatype of ORGANIZATION_ID from number to nvarchar
 New Fields: 
*/

ALTER TABLE STG_OPERATION ALTER COLUMN ORGANIZATION_ID nvarchar(10) NOT NULL;

Insert Into SQL_UPDATE values ('m190805b', '7.10.10', GETDATE(), GETDATE());
