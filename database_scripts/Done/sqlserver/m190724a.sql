/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/24/2019
   versions: WEB
      issue: TQ-360 
       desc: 
 New Fields: Make the following fields Nullable
*/

ALTER TABLE STG_PROJECT ALTER COLUMN TASK_ID numeric(10, 0) NULL;
ALTER TABLE STG_PROJECT ALTER COLUMN TASK_NUMBER nvarchar(30) NULL;
ALTER TABLE STG_PROJECT ALTER COLUMN TASK_NAME nvarchar(60) NULL;

Insert Into SQL_UPDATE values ('m190724a', '7.10.10', GETDATE(), GETDATE());
