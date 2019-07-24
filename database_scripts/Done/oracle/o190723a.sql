/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/23/2019
    versions: 7.10.10
      issue: 35312
       desc: Add Setup fields for Criteria importing
*/

alter table IP_SETUP add ENABLE_IP_CRITERIA_IMPORT varchar2(1 char) default 'F';
alter table RI_SETUP add ENABLE_RI_CRITERIA_IMPORT varchar2(1 char) default 'F';

alter table IP_PWADMIN add ALLOW_IP_CRITERIA_IMPORT varchar2(1 char) default 'F';
alter table IP_PWADMIN add ALLOW_IP_RESULTS_IMPORT varchar2(1 char) default 'F'; 

alter table RI_PWADMIN add ALLOW_RI_CRITERIA_IMPORT varchar2(1 char) default 'F';
alter table RI_PWADMIN add ALLOW_RI_RESULTS_IMPORT varchar2(1 char) default 'F';

Insert Into SQL_UPDATE values ('o190723a', '7.10.10', SYSDATE, SYSDATE);
