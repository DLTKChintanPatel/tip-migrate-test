/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/21/2019
   versions: 
      issue: TQ-1505
       desc: Change SUBINVENTORY field data type from varchar to nvarchar.
 New Fields:
*/

ALTER TABLE STG_LOT_TRANSACTIONS ALTER COLUMN SUBINVENTORY nvarchar(20) NOT NULL;