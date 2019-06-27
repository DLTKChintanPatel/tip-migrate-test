/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: Add OP_CRIT_REQ_TOOLS table.
 New Fields: 
*/

CREATE TABLE OP_CRIT_REQ_TOOLS (
  OP_CRIT_REQ_TOOLS_Pk numeric(10,0) IDENTITY(1,1) NOT NULL,
  OPERATION_CODE nvarchar(15) NOT NULL,
  REVISION numeric(10,0) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  ASSET_NAME nvarchar(32) NOT NULL,
  ASSET_TYPE nvarchar(1) NOT NULL
);

Alter Table OP_CRIT_REQ_TOOLS Add Constraint OP_CRIT_REQ_TOOLS_PK Primary Key (OP_CRIT_REQ_TOOLS_PK);
