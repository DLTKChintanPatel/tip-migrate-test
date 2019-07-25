/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/25/2019
   versions: WEB
      issue: TQ-360 
       desc: 
 New Fields: Make the following fields Nullable
*/

ALTER TABLE G_PROJECT_TASK ALTER COLUMN TASK_NAME nvarchar(60) NULL;

Insert Into SQL_UPDATE values ('m190725a', '7.10.10', GETDATE(), GETDATE());
