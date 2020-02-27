/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 02/26/2020
   versions: 7.10
      issue: 39782
       desc: Add DATE_REVISED, REVISED_BY column in SPC_MACHINES table.


       
*/

--ORACLE
ALTER TABLE SPC_MACHINES ADD DATE_REVISED DATE;
ALTER TABLE SPC_MACHINES ADD REVISED_BY VARCHAR2(8 CHAR);
