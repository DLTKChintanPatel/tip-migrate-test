/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 08/13/2019
   versions: 7.10
      issue: 37166
       desc: Add new column in TCM_INV_STAT table.
*/

ALTER TABLE TCM_INV_STAT ADD ALW_TRANS_ALLOC_LAB_WORK_ONLY nvarchar(1) NOT NULL DEFAULT 'F';

Insert Into SQL_UPDATE values ('m190813b', '7.10.10', GETDATE(), GETDATE());
