/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 07/11/2019
   versions: 7.10.9
      issue: Add an identity column and PK in INT_SN_TRANS_TMP
       desc: 
 New Fields:

*/

alter table INT_SN_TRANS_TMP add SN_TRANS_TMP_ID numeric(10,0) identity(1,1) not null;

alter table INT_SN_TRANS_TMP add constraint SN_TRANS_TMP_PK primary key (SN_TRANS_TMP_ID);