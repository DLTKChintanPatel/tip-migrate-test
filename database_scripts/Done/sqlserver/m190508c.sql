/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/08/2019
   versions: WEB
      issue: 
       desc: Create RI_TRANSACT_EXT table to add INVENTORY_ITEM_NUMBER to RI Transaction
 New Fields: INVENTORY_ITEM_NUMBER	
*/


CREATE TABLE RI_TRANSACT_EXT (
  RI_TRANSACT_PK numeric(10,0) NOT NULL,
  INVENTORY_ITEM_NUMBER nvarchar(100),
  BUSINESS_UNIT nvarchar(3) NOT NULL
);