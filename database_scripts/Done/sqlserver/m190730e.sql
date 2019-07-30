/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: 7.10.9
      issue: 
       desc: Add new table for LOGGED IN USERS
 New Fields: 
*/

CREATE TABLE G_LOGGED_IN_USERS (
  G_LOGGED_IN_USERS_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
  LOGINID nvarchar(8) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  MACHINE nvarchar(50),
  CONNECT_TIME datetime,
  LAST_ACTIVE datetime
);

ALTER TABLE G_LOGGED_IN_USERS ADD CONSTRAINT G_LOGGED_IN_USERS_PK PRIMARY KEY (G_LOGGED_IN_USERS_PK);

Insert Into SQL_UPDATE values ('m190730e', '7.10.10', GETDATE(), GETDATE());
