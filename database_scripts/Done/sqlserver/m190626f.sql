/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: 
       desc: Add GT_CRIT_REQ_TOOLS table.
 New Fields: 
*/

CREATE TABLE GT_CRIT_REQ_TOOLS (
  GT_CRIT_REQ_TOOLS_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
  CRIT_SN numeric(10,0) NOT NULL,
  CRIT_CODE nvarchar(20) NOT NULL,
  CRIT_REV numeric(10,0) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  ASSET_NAME nvarchar(32) NOT NULL,
  ASSET_TYPE nvarchar(1) NOT NULL
);

Alter Table GT_CRIT_REQ_TOOLS Add Constraint GT_CRIT_REQ_TOOLS_PK Primary Key (GT_CRIT_REQ_TOOLS_PK);
