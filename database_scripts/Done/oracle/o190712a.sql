/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 07/11/2019
   versions: 7.10.9
      issue: Add an identity column in INT_SN_TRANS_TMP
       desc: 
 New Fields:

*/

alter table INT_SN_TRANS_TMP add SN_TRANS_TMP_ID number(10,0);
update INT_SN_TRANS_TMP set SN_TRANS_TMP_ID = rownum;
alter table INT_SN_TRANS_TMP add constraint INT_SN_TRANS_TMP_PK Primary Key(SN_TRANS_TMP_ID);

CREATE SEQUENCE INT_SN_TRANS_TMP_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;

CREATE OR REPLACE TRIGGER INT_SN_TRANS_TMP_TRG BEFORE INSERT ON INT_SN_TRANS_TMP FOR EACH ROW WHEN ((NEW.SN_TRANS_TMP_ID IS NULL) OR (NEW.SN_TRANS_TMP_ID = 0)) BEGIN :NEW.SN_TRANS_TMP_ID := INT_SN_TRANS_TMP_SEQ.NEXTVAL; END;
/

Insert Into SQL_UPDATE values ('o190712a', '7.10.10', SYSDATE, SYSDATE);
