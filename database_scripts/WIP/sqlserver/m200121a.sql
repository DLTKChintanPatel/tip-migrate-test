/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 01/21/2020
   versions: 7.10
      issue: 37828
       desc: Add new columns in GT_TYPE and GT_STATUS tables.


       
*/

--MSSQL
Alter Table GT_TYPE Add MANAGE_CALIB_BY_STATUS nvarchar(1) NOT NULL DEFAULT 'N';
Alter Table GT_TYPE_HIST Add MANAGE_CALIB_BY_STATUS nvarchar(1) NOT NULL DEFAULT 'N';

Alter Table GT_STATUS Add PREVENT_CALIB nvarchar(1) NOT NULL DEFAULT 'F';
