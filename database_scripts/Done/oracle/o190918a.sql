/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/18/2019
   versions: 
      issue: 
       desc: Add new fields to G_HOST_TRANS 
 New Fields: TASK_ID, PROJECT_ID, LOCATOR_ID
*/

ALTER TABLE G_HOST_TRANS ADD TASK_ID NUMBER(10,0);
ALTER TABLE G_HOST_TRANS ADD PROJECT_ID NUMBER(10,0);
ALTER TABLE G_HOST_TRANS ADD LOCATOR_ID NUMBER(10,0);

Insert Into SQL_UPDATE values ('o190918a', '10.0.0.06', SYSDATE, SYSDATE);
