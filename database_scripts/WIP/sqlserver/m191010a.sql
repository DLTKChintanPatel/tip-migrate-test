/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/10/2019
   versions: WEB
      issue: 
       desc: Add STEP_ORDER column to STG_BOM_LOWER table. 
 New Fields:     
*/

ALTER TABLE STG_BOM_LOWER ADD STEP_ORDER NUMERIC(10, 0);

