/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 01/21/2020
   versions: 7.10
      issue: 37828
       desc: Add AUTO_GEN_LABEL column in TCM_SETUP table.


       
*/

--ORACLE
ALTER TABLE GT_TYPE ADD MANAGE_CALIB_BY_STATUS VARCHAR2(1 CHAR) DEFAULT 'N';
ALTER TABLE GT_TYPE_HIST ADD MANAGE_CALIB_BY_STATUS VARCHAR2(1 CHAR) DEFAULT 'N';

ALTER TABLE GT_STATUS ADD PREVENT_CALIB VARCHAR2(1 CHAR) DEFAULT 'F';
