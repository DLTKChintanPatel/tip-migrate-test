/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Create CH_TYPE_EXT table
 New Fields: 
*/

CREATE TABLE CH_TYPE_EXT (
  CH_TYPE_PK number(10,0) NOT NULL,
  BUSINESS_UNIT varchar2(3 char) NOT NULL,
  TYPE_CODE varchar2(2 char) NOT NULL,
  TYPE_REV number(10,0) NOT NULL,
  USE_EMAIL_FOR_CH varchar2(1 char) DEFAULT 'T',
  NOTI_TEMPLT_ESCALATION varchar2(100 char) DEFAULT 'Default CH Escalation Template',
  NOTI_TEMPLT_WARN_USER varchar2(100 char) DEFAULT 'Default CH Escalation Template',
  NOTI_TEMPLT_REASSIGNED varchar2(100 char) DEFAULT 'Default CH Notification Template'
);

ALTER TABLE CH_TYPE_EXT ADD CONSTRAINT CH_TYPE_EXT_PK PRIMARY KEY (CH_TYPE_PK);

Insert Into SQL_UPDATE values ('o190805c', '7.10.10', SYSDATE, SYSDATE);
