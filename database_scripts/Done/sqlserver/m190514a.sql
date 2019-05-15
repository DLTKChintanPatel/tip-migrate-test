/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/14/2019
   versions: WEB
      issue: 
       desc: Create MSG_JOB and SERVICE_REG tables
 New Fields: 	
*/

CREATE TABLE MSG_JOB (
  JID NVARCHAR(50) NOT NULL,
  NID NVARCHAR(50) NOT NULL,
  TOPIC NVARCHAR(50) NOT NULL,
  MSG NVARCHAR(1000) NOT NULL,
  CREATED DATETIME NOT NULL
);

Alter Table MSG_JOB Add Constraint MSG_JOB_PK Primary Key (JID);  
  
CREATE TABLE SERVICE_REG (
  ID NVARCHAR(50) NOT NULL,
  CREATED DATETIME NOT NULL,
  UPDATED DATETIME NOT NULL
); 

Alter Table SERVICE_REG Add Constraint SERVICE_REG_PK Primary Key (ID);
