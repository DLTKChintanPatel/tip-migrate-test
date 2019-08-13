/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 08/12/2019
   versions: 7.10
      issue: 37166
       desc: Add new column in TCM_PWADMIN table.


       
*/

--MSSSQL
ALTER TABLE TCM_PWADMIN ADD ALLOW_TRANS_ALLOC_LAB_WORK nvarchar(1) NOT NULL DEFAULT 'F';