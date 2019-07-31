/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/16/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional field for attachment and purchasing detail logging 
*/

alter table G_TRANSACT_LOG add ATTACHMENT_GRP number(10,0);
alter table G_TRANSACT_LOG add PROPRIETARY varchar2(1 char); 
alter table G_TRANSACT_LOG add PO_NUMBER varchar2(20 char);
alter table G_TRANSACT_LOG add PO_LINE number(10,0);

Insert Into SQL_UPDATE values ('o190716b', '7.10.10', SYSDATE, SYSDATE);