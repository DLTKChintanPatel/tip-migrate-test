/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/01/2019
   versions: WEB
      issue: 
       desc: R_STATUS column for G_LOGGED_IN_USERS
 New Fields: 
*/

ALTER TABLE G_LOGGED_IN_USERS ADD R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL;

Insert Into SQL_UPDATE values ('m190801b', '7.10.10', GETDATE(), GETDATE());
