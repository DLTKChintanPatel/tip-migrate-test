/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/01/2019
   versions: WEB
      issue: 
       desc: Add MISSING COLUMN TO STG_PROJECT
*/

ALTER TABLE STG_PROJECT ADD HOST_LAST_MODIFIED_DATE DATE;

Insert Into SQL_UPDATE values ('o190901a', '7.10.11', SYSDATE, SYSDATE);
