/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 03/09/2020
   versions: 7.10
      issue: 38940
       desc: Add new columns in IM_MATERIAL_ALLOCATION, TCM_TRANSACTION tables.
       
*/

--MSSQL
ALTER TABLE IM_MATERIAL_ALLOCATION ADD LIFE_LIMIT_EXP_DATE datetime;

ALTER TABLE TCM_TRANSACTION ADD LIFE_LIMIT_EXP_DATE datetime;