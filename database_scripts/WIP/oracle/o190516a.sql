/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: ALTERNATE
*/

alter table G_MANUFACTURING_PLAN add ALTERNATE varchar2(10 char);
alter table G_MANUFACTURING_PLAN_AUDIT add ALTERNATE varchar2(10 char);