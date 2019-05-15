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
  JID VARCHAR2(50 char) NOT NULL,
  NID VARCHAR2(50 char) NOT NULL,
  TOPIC VARCHAR2(50 char) NOT NULL,
  MSG VARCHAR2(1000 char) NOT NULL,
  CREATED DATE NOT NULL
); 

Alter Table MSG_JOB Add Constraint MSG_JOB_PK Primary Key (JID);     
	
CREATE TABLE SERVICE_REG (
  ID VARCHAR2(50 char) NOT NULL,
  CREATED DATE NOT NULL,
  UPDATED DATE NOT NULL
);

Alter Table SERVICE_REG Add Constraint SERVICE_REG_PK Primary Key (ID);
