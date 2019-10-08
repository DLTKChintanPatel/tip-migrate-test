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

alter table SPC_WECO_SETUP add WECO_9_SUCC_IN_ZONE_C varchar2(1 char) DEFAULT 'F' NOT NULL;
