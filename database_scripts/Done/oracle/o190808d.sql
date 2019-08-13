/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 08/08/2019
   versions: 10.0.0-TIPWEB.04
      issue: 37188
       desc: Identify element if data can be carry forward to next screen or not
 New Fields: N/A
*/

alter table G_UI_ELEMENTS add CARRY_FORWARD_DATA varchar2(1 char);
update G_UI_ELEMENTS set CARRY_FORWARD_DATA = 'F';
alter table G_UI_ELEMENTS modify (CARRY_FORWARD_DATA varchar2(1 char) not null);

Insert Into SQL_UPDATE values ('o190808d', '7.10.10', SYSDATE, SYSDATE);
