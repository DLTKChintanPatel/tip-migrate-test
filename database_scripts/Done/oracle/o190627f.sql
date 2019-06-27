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
  OP_CRIT_REQ_TOOLS_PK number(10,0) not null,
  OPERATION_CODE varchar2(15 char) not null,
  REVISION number(10,0) not null,
  BUSINESS_UNIT varchar2(3 char) not null,
  ASSET_NAME varchar2(32 char) not null,
  ASSET_TYPE varchar2(1 char) not null
);

Alter Table OP_CRIT_REQ_TOOLS Add Constraint OP_CRIT_REQ_TOOLS_PK Primary Key (OP_CRIT_REQ_TOOLS_PK);

CREATE SEQUENCE OP_CRIT_REQ_TOOLS_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;
