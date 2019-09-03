/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: 
*/

DROP INDEX STG_WORK_CENTER001 on STG_WORK_CENTER;

Insert Into SQL_UPDATE values ('m190820a', '7.10.11', GETDATE(), GETDATE());
