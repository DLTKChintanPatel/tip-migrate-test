/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Remove R_STATUS and add SESSION_ID to G_LOGGED_IN_USERS
 New Fields: 
*/

ALTER TABLE G_LOGGED_IN_USERS DROP COLUMN R_STATUS;
ALTER TABLE G_LOGGED_IN_USERS ADD SESSION_ID varchar2(100 char) NOT NULL;
CREATE UNIQUE INDEX G_LOGGED_IN_USERS_001 ON G_LOGGED_IN_USERS (BUSINESS_UNIT,LOGINID,SESSION_ID);

Insert Into SQL_UPDATE values ('o190805g', '7.10.10', SYSDATE, SYSDATE);
