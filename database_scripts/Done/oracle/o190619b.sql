/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 06/19/2019
   versions: WEB
      issue: 
       desc: Rename column PROJECT_ID to HOST_PROJECT_ID 
 New Fields: 
*/

ALTER TABLE G_PROJECT RENAME COLUMN PROJECT_ID TO HOST_PROJECT_ID;
ALTER TABLE G_PROJECT MODIFY HOST_PROJECT_ID number(10, 0) NULL; 
