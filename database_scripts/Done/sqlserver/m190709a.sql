/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 07/09/2019
   versions: WEB
      issue: 
       desc: Add Sub Step Number field to SN Lower Level table.
 New Fields: 
*/

ALTER TABLE SN_LOWER_LEVEL ADD STEP_ORDER_SUB numeric(10, 0);

Insert Into SQL_UPDATE values ('m190709a', '7.10.10', GETDATE(), GETDATE());
