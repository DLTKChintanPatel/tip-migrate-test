/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 05/31/2019
   versions: 
      issue: 
       desc: Request maximum description text limit be increased to 80 characters
*/

ALTER TABLE CA_TASK_PLAN ALTER COLUMN CORRECT_LONG_DESC NVARCHAR(80);
ALTER TABLE CA_TASK_PLAN_HIST ALTER COLUMN CORRECT_LONG_DESC NVARCHAR(80);
ALTER TABLE CA_TASK_PLAN_TEMPLATE_LOWER ALTER COLUMN CORRECT_LONG_DESC NVARCHAR(80);

ALTER TABLE G_HOST_VENDOR_PROCESS ALTER COLUMN PROCESS_DESC NVARCHAR(80);
