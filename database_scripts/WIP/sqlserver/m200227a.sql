/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 02/27/2020
   versions: 7.10
      issue: 39782
       desc: Add DATE_REVISED, REVISED_BY column in SPC_MACHINES, G_FINDING_CODES table.


       
*/

--MSSQL
ALTER TABLE SPC_MACHINES ADD DATE_REVISED datetime;
ALTER TABLE SPC_MACHINES ADD REVISED_BY NVARCHAR(8);

ALTER TABLE G_FINDING_CODES ADD DATE_REVISED datetime;
ALTER TABLE G_FINDING_CODES ADD REVISED_BY NVARCHAR(8);

