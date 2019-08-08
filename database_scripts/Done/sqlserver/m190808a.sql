/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/08/2019
   versions: WEB
      issue: 
       desc: ADD TRANS_TYPE field to STG_WORK_CENTER table
 New Fields: 
*/

ALTER TABLE STG_WORK_CENTER ADD TRANS_TYPE nvarchar(1) NOT NULL;

Insert Into SQL_UPDATE values ('m190808a', '7.10.10', GETDATE(), GETDATE());
