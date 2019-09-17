/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/12/2019
    versions: WEB
      issue: TQ-592
       desc: refactor bad operation data, if an opreation has plan number NULL then plan revision must be NULL
*/

UPDATE G_OPERATION SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL;
UPDATE G_OPERATION_EXT SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL;
UPDATE G_OPERATION_HIST SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL;

Insert Into SQL_UPDATE values ('o190912b', '10.0.0.05', SYSDATE, SYSDATE);
