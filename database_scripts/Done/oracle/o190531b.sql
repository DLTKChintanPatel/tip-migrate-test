/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 05/31/2019
   versions: 
      issue: 
       desc: Request maximum description text limit be increased to 80 characters
*/

ALTER TABLE CA_TASK_PLAN MODIFY CORRECT_LONG_DESC VARCHAR2(80 CHAR);
ALTER TABLE CA_TASK_PLAN_HIST MODIFY CORRECT_LONG_DESC VARCHAR2(80 CHAR);
ALTER TABLE CA_TASK_PLAN_TEMPLATE_LOWER MODIFY CORRECT_LONG_DESC VARCHAR2(80 CHAR);

ALTER TABLE G_HOST_VENDOR_PROCESS MODIFY PROCESS_DESC VARCHAR2(80 CHAR);
