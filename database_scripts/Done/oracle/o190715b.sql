/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2019
   versions: 7.10.10
      issue: TQ-102
       desc: Add new field to STG_WORK_ORDER
 New Fields: Contract
*/

alter table STG_WORK_ORDER add CONTRACT varchar2(130 char);

Insert Into SQL_UPDATE values ('o190715b', '7.10.10', SYSDATE, SYSDATE);
