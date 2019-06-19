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

CREATE TABLE SPC_WECO_SETUP_EXT (
  SPC_WECO_SETUP_PK numeric(10,0) NOT NULL,
  WECO_9_SUCC_IN_ZONE_C nvarchar(1) NOT NULL
);

ALTER TABLE SPC_WECO_SETUP_EXT ADD CONSTRAINT SPC_WECO_SETUP_EXT_PK PRIMARY KEY (SPC_WECO_SETUP_PK);