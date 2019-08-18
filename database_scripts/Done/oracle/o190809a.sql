/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/09/2019
   versions: WEB
      issue: 
       desc: This fixes the trigger for AM_RESULT / AM_RESULT_PK so that it doesn't fire if it's not needed. This is an Oracle only fix
 New Fields: 
*/

CREATE OR REPLACE TRIGGER AM_RESULT_TRG BEFORE INSERT ON AM_RESULT FOR EACH ROW WHEN ((NEW.AM_RESULT_PK IS NULL) OR (NEW.AM_RESULT_PK < 1)) BEGIN :NEW.AM_RESULT_PK := AM_RESULT_SEQ.NEXTVAL; END;
/

Insert Into SQL_UPDATE values ('o190809a', '7.10.10', SYSDATE, SYSDATE);
