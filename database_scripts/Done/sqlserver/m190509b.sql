/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create G_PLANNING_TYPE table
 New Fields: 	
*/

CREATE TABLE G_PLANNING_TYPE(
  G_PLANNING_TYPE_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
  PLANNING_TYPE nvarchar(50) NOT NULL,
  PLANNING_DESC nvarchar(240),
  IS_DEFAULT nvarchar(1) NOT NULL,
  R_STATUS nvarchar(1) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  WHO_MODIFIED nvarchar(8),
  DATE_MODIFIED datetime
);

Alter Table G_PLANNING_TYPE Add Constraint G_PLANNING_TYPE_PK Primary Key (G_PLANNING_TYPE_PK); 

CREATE UNIQUE INDEX G_PLANNING_TYPE001 ON G_PLANNING_TYPE (PLANNING_TYPE, BUSINESS_UNIT);
