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

sp_rename 'G_PROJECT.PROJECT_ID', 'HOST_PROJECT_ID', 'COLUMN';
ALTER TABLE G_PROJECT ALTER COLUMN HOST_PROJECT_ID numeric(10, 0) NULL; 
