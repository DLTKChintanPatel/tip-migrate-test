/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/01/2019
   versions: WEB
      issue: 
       desc: Create DM_TYPE_EXT_HIST for email notification settings.
 New Fields: 
*/

CREATE TABLE DM_TYPE_EXT_HIST (
  DM_TYPE_HIST_PK NUMBER(10,0) NOT NULL,
  DM_TYPE_PK NUMBER(10,0) NOT NULL,
  TYPE_REV NUMBER(10,0) NOT NULL,
  BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
  TYPE_CODE VARCHAR2(2 char) NOT NULL,		
  USE_EMAIL_FOR_DM VARCHAR2(1 char),	
  NOTI_TEMPLT_WARN_USER VARCHAR2(100 char),
  NOTI_TEMPLT_REASSIGNED VARCHAR2(100 char),
  NOTI_TEMPLT_ESCALATION VARCHAR2(100 char)
);

ALTER TABLE DM_TYPE_EXT_HIST add constraint DM_TYPE_EXT_HIST_PK primary key (DM_TYPE_HIST_PK);

Insert Into SQL_UPDATE values ('o190801c', '7.10.10', SYSDATE, SYSDATE);
