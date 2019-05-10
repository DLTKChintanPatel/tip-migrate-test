/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_PLAN_APPR table. 
 New Fields: 	
*/

CREATE TABLE G_PLAN_APPR(
  G_PLAN_APPR_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
  APPROVEDBY nvarchar(8),
  ASMNT_ORDER numeric(10,0),
  PLAN_APPROVAL_STATUS nvarchar(8),
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  TRANSACTED_BY nvarchar(8),
  TRANSACTION_COMPLETED datetime,
  PLAN_ITEM nvarchar(20) NOT NULL,
  ITEM_VALUE nvarchar(32) NOT NULL,
  PLAN_NUMBER numeric(10,0) NOT NULL,
  PLAN_REVISION numeric(10,0) NOT NULL,
  SPEC_INST_SN numeric(10,0),
  REVISION nvarchar(10)
);

Alter Table G_PLAN_APPR Add Constraint G_PLAN_APPR_PK Primary Key (G_PLAN_APPR_PK);
