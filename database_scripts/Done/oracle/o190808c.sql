/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 08/08/2019
   versions: 10.0.0-TIPWEB.04
      issue: 37188
       desc: Keep track of migration of TIPQA popups to WEB
 New Fields: N/A
*/

CREATE TABLE POPUP_MIGRATION_STATUS (
  FORM_ID numeric(10,0) NOT NULL,
  MODULE varchar2(3 char) NOT NULL,
  BUSINESS_UNIT varchar2(3 char) NOT NULL,
  DATE_COMPLETED date
);

CREATE UNIQUE INDEX POPUP_MIGRATION_STATUS001 ON POPUP_MIGRATION_STATUS (FORM_ID, MODULE, BUSINESS_UNIT);

Insert Into SQL_UPDATE values ('o190808c', '7.10.10', SYSDATE, SYSDATE);
