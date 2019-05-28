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

create table SN_LOWER_LEVEL_EXT (
  SN_LOWER_LEVEL_PK number(10,0) NOT NULL,
  CONTAINER varchar2(50 char),
  INVENTORY_ITEM_NUMBER varchar2(20 char),
  TRACE_BY_INVENTORY_ITEM_NUMBER varchar2(1 char) DEFAULT ('F') NOT NULL
);

alter table SN_LOWER_LEVEL_EXT add CONSTRAINT SN_LOWER_LEVEL_EXT_PK PRIMARY KEY (SN_LOWER_LEVEL_PK);
