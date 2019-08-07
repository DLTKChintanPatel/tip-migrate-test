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
  CH_TYPE_PK numeric(10,0) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  TYPE_CODE nvarchar(2) NOT NULL,
  TYPE_REV numeric(10,0) NOT NULL,
  USE_EMAIL_FOR_CH nvarchar(1) DEFAULT 'T',
  NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default CH Escalation Template',
  NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default CH Escalation Template',
  NOTI_TEMPLT_REASSIGNED nvarchar(100) DEFAULT 'Default CH Notification Template'
);

ALTER TABLE CH_TYPE_EXT ADD CONSTRAINT CH_TYPE_EXT_PK PRIMARY KEY (CH_TYPE_PK);

Insert Into SQL_UPDATE values ('m190805c', '7.10.10', GETDATE(), GETDATE());
