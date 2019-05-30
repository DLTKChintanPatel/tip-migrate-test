/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/30/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: TRACE_BY_INVENTORY_ITEM_NUMBER 	
*/

ALTER TABLE SN_BOM_LOWER ADD TRACE_BY_INVENTORY_ITEM_NUMBER NVARCHAR(1) DEFAULT 'F' NOT NULL;