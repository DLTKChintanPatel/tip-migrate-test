/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/18/2019
   versions: 
      issue: 
       desc: Add PROJECT_ID to G_PROJECT_TASK 
 New Fields: PROJECT_ID
*/

ALTER TABLE G_PROJECT_TASK ADD PROJECT_ID NUMBER(10,0);

UPDATE G_PROJECT_TASK SET PROJECT_ID = 0;

ALTER TABLE G_PROJECT_TASK MODIFY PROJECT_ID NUMBER(10,0) NOT NULL;

Insert Into SQL_UPDATE values ('o190918c', '10.0.0.06', SYSDATE, SYSDATE);
