/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create GD_PROGRAM_TO_LOGIN table
 New Fields: 	
*/

CREATE TABLE GD_PROGRAM_TO_LOGIN(
  GD_PROGRAM_TO_LOGIN_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
  PROGRAM_CODE nvarchar(20) NOT NULL,
  LOGINID nvarchar(8) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  ORIG_BUSINESS_UNIT nvarchar(3) NOT NULL,
  WHO_MODIFIED nvarchar(8),
  DATE_MODIFIED datetime
);

Alter Table GD_PROGRAM_TO_LOGIN Add Constraint GD_PROGRAM_TO_LOGIN_PK Primary Key (GD_PROGRAM_TO_LOGIN_PK); 

CREATE UNIQUE INDEX GD_PROGRAM_TO_LOGIN001 ON GD_PROGRAM_TO_LOGIN (PROGRAM_CODE, LOGINID, BUSINESS_UNIT);
