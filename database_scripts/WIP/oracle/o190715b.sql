/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 19/06/2019
   versions: 7.10.9
      issue: TQ-102
       desc: Add new field to STG_WORK_ORDER
 New Fields: Contract
*/

-- WORK ORDER
alter table STG_WORK_ORDER add CONTRACT varchar2(130 char);