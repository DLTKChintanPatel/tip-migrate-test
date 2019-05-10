/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add SN_SPEC_INSTRUCTIONS_EXT table. 
 New Fields: 	
*/

CREATE TABLE SN_SPEC_INSTRUCTIONS_EXT(
  SPEC_INST_SN numeric(10, 0) NOT NULL,
  SPEC_INST_REV numeric(10, 0) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  SN_SPEC_INSTRUCTIONS_PK numeric(10, 0) NOT NULL,
  PLAN_NUMBER numeric(10, 0),
  PLAN_REVISION numeric(10, 0),
  PLAN_APPROVAL_STATUS nvarchar(8),
  APPROVAL_MTSN numeric(10,0),
  ATTACH_GRP_APPR numeric(10,0)
);

CREATE UNIQUE INDEX SN_SPEC_INSTRUCTIONS_EXT001 ON SN_SPEC_INSTRUCTIONS_EXT (SPEC_INST_SN, SPEC_INST_REV, BUSINESS_UNIT);
