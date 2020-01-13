/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 01/13/2020
   versions: 7.10
      issue: 38955
       desc: Add AUTO_GEN_LABEL column in TCM_SETUP table.


       
*/

--MSSQL
ALTER TABLE TCM_SETUP ADD AUTO_GEN_LABEL VARCHAR2(1 CHAR) DEFAULT 'F' NOT NULL;


