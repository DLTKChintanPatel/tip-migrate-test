/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: 
       desc: Make fields nullable
 New Fields: 
*/

ALTER TABLE STG_OPERATION ALTER COLUMN DEPARTMENT_CODE NVARCHAR(10) NULL;
ALTER TABLE STG_OPERATION ALTER COLUMN DEPARTMENT_ID NUMERIC(10, 0) NULL;
ALTER TABLE STG_OPERATION ALTER COLUMN STANDARD_OPERATION_ID NUMERIC(10, 0) NULL;

Insert Into SQL_UPDATE values ('m190730f', '7.10.10', GETDATE(), GETDATE());
