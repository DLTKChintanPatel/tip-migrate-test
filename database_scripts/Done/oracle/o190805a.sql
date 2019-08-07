/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Change type code name and size
 New Fields: 
*/

ALTER TABLE DM_TYPE_EXT DROP COLUMN TYPE_CODE;
ALTER TABLE DM_TYPE_EXT_HIST DROP COLUMN TYPE_CODE;

ALTER TABLE DM_TYPE_EXT ADD DM_TYPE_CODE VARCHAR2(30 char) NOT NULL;
ALTER TABLE DM_TYPE_EXT_HIST ADD DM_TYPE_CODE VARCHAR2(30 char) NOT NULL;

Insert Into SQL_UPDATE values ('o190805a', '7.10.10', SYSDATE, SYSDATE);
