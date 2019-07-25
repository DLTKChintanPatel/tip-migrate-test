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

-- Make TASK_NAME field of G_PROJECT_TASK nullable
ALTER TABLE G_PROJECT_TASK ALTER COLUMN TASK_NAME nvarchar(60) NULL;