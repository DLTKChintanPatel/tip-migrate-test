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

ALTER TABLE G_PROJECT_TASK MODIFY TASK_NAME varchar2(60 char) NULL;

Insert Into SQL_UPDATE values ('o190725a', '7.10.10', SYSDATE, SYSDATE);
