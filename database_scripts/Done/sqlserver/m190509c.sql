/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create MD_PWADMIN table
 New Fields: 	
*/

CREATE TABLE MD_PWADMIN(
  SECURITY_GROUP nvarchar(10) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  ALW_EDIT_MFG_PLAN nvarchar(1) NOT NULL,
  ALW_PRIOR_RLS_PLAN nvarchar(1) NOT NULL,
  ALW_RMV_HOLD nvarchar(1) NOT NULL,
  ALW_ASSOC_MFG_PLAN nvarchar(1) NOT NULL,
  ALW_ADD_REQUIREMENT nvarchar(1) NOT NULL,
  ALLOW_APPROVAL_OVERRIDE nvarchar(1) NOT NULL,
  MD_PWADMIN_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
  ALW_EDIT_WORK_ORDER nvarchar(1) NOT NULL
);

Alter Table MD_PWADMIN Add Constraint MD_PWADMIN_PK Primary Key (MD_PWADMIN_PK); 
  
CREATE UNIQUE INDEX MD_PWADMIN001 ON MD_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT);
