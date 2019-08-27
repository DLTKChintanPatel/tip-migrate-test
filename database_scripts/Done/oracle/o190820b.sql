/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 08/16/2019
   versions: 7.10
      issue: 36879
       desc: Add comments mtsn and attachment group fields to SR Qualitative Analysis records.
*/

ALTER TABLE SR_QIC_RANKS ADD COMMENTS_MTSN NUMBER(10, 0);

ALTER TABLE SR_QIC_RANKS ADD ATTACHMENT_GRP NUMBER(10, 0);
UPDATE SR_QIC_RANKS SET ATTACHMENT_GRP = 0 WHERE ATTACHMENT_GRP IS NULL;
ALTER TABLE SR_QIC_RANKS MODIFY ATTACHMENT_GRP NUMBER(10, 0) NOT NULL;

Insert Into SQL_UPDATE values ('o190820b', '7.10.11', SYSDATE, SYSDATE);
