/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 06/18/2019
   versions: WEB
      issue: 
       desc: Update SQL Update table to reflect newly added SQL Updates
 New Fields: 
*/


Insert Into SQL_UPDATE values ('m190618a', '7.10.9', GETDATE(), GETDATE());
Insert Into SQL_UPDATE values ('m190618b', '7.10.9', GETDATE(), GETDATE()); 
