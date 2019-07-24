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

ALTER TABLE STG_PROJECT MODIFY TASK_ID NUMBER(10, 0) NULL;
ALTER TABLE STG_PROJECT MODIFY TASK_NUMBER varchar2(30 char) NULL;
ALTER TABLE STG_PROJECT MODIFY TASK_NAME varchar2(60 char) NULL;

Insert Into SQL_UPDATE values ('o190724a', '7.10.10', SYSDATE, SYSDATE);
