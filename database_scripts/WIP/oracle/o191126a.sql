/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: WEB
      issue: 
       desc: Add Revised by and Date Revised columns into Part Criticality code table
 New Fields: REVISED_BY, DATE_REVISED
*/

ALTER TABLE G_PART_CRITICALITY ADD REVISED_BY VARCHAR2(8) NULL;
ALTER TABLE G_PART_CRITICALITY ADD DATE_REVISED DATE NULL;

