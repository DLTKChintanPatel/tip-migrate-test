/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: ALTER
*/

ALTER TABLE G_MANUFACTURING_PLAN ADD ALTERNATE nvarchar(10);
ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD ALTERNATE nvarchar(10);