/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/2/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional fields to G_TRANSACT_LOG 
*/

alter table G_TRANSACT_LOG add V_NUMBER varchar2(30 char);
alter table G_TRANSACT_LOG add SITE_CODE varchar2(15 char);
alter table G_TRANSACT_LOG add MODULE_TYPE varchar2(5 char);
alter table G_TRANSACT_LOG add SEQUENCE_NUMBER number(10, 0);
alter table G_TRANSACT_LOG add REVISION varchar2(10 char);
alter table G_TRANSACT_LOG add EVENT_TYPE varchar2(20 char);
alter table G_TRANSACT_LOG add FORM varchar2(40 char);
alter table G_TRANSACT_LOG add FILENAME varchar2(255 char);
alter table G_TRANSACT_LOG add YEAR_MONTH varchar2(41 char);
alter table G_TRANSACT_LOG add AT_SN number(10, 0);
alter table G_TRANSACT_LOG add EXPORT_LICENSE varchar2(20 char);
alter table G_TRANSACT_LOG add EXPORT_DATE_VALID date;
alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_US varchar2(50 char);
alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_UK varchar2(60 char);
alter table G_TRANSACT_LOG add CONNECTION_IP varchar2(45 char);

ALTER TABLE G_SETUP RENAME COLUMN ENABLE_TRANSACTION_LOGGING TO ENABLE_EXTERNAL_TRANS_LOGGING;
