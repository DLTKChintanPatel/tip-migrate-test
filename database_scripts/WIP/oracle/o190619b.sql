/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2019
   versions: WEB
      issue: 
       desc:
 New Fields: Create SPC_WECO_SETUP_EXT table
*/

create table SPC_WECO_SETUP_EXT (
  SPC_WECO_SETUP_PK number(10,0) NOT NULL,
  WECO_9_SUCC_IN_ZONE_C varchar2(1 char) NOT NULL
);

alter table SPC_WECO_SETUP_EXT add CONSTRAINT SPC_WECO_SETUP_EXT_PK PRIMARY KEY (SPC_WECO_SETUP_PK);