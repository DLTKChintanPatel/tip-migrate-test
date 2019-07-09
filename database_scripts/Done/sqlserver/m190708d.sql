/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 07/08/2019
   versions: WEB
      issue: 
       desc: Add Step Order Sub to SN_BOM_LOWER
 New Fields: 
*/

ALTER TABLE SN_BOM_LOWER ADD STEP_ORDER_SUB numeric(10, 0);
