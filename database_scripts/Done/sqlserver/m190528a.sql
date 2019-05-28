/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/28/2019
   versions: WEB
      issue: 
       desc: Create SN_LOWER_LEVEL_EXT table
 New Fields: 	
*/

CREATE TABLE SN_LOWER_LEVEL_EXT (
  SN_LOWER_LEVEL_PK numeric(10,0) NOT NULL,
  CONTAINER nvarchar(50),
  INVENTORY_ITEM_NUMBER nvarchar(20),
  TRACE_BY_INVENTORY_ITEM_NUMBER nvarchar(1) DEFAULT ('F') NOT NULL
);

ALTER TABLE SN_LOWER_LEVEL_EXT ADD CONSTRAINT SN_LOWER_LEVEL_EXT_PK PRIMARY KEY (SN_LOWER_LEVEL_PK);