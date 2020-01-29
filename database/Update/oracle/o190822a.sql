/*
   Quality Database Modification SQL Script
   Copyright (C) Tip Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/22/2019
   versions: WEB
      issue:
	   desc: Create Email Message table for Web
 New Fields:
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190822a';
  res := update_begin_step(filename, '7.10.11');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -------------------------------------------------------------------------
      --                        Put all SQL statements here
      -------------------------------------------------------------------------
	  Begin
      Execute Immediate
      'CREATE TABLE G_EMAIL_MSG_WEB (
        MSG_ID NUMBER(10,0) NOT NULL,
        RECIPIENT_CODE VARCHAR2(30 CHAR) NOT NULL,
        RECIPIENT_TYPE VARCHAR2(1 CHAR) NOT NULL,
        RECIPNT_EMAIL_ADDR VARCHAR(255 CHAR),
        MESSAGE_TYPE VARCHAR2(6 CHAR),
        MESSAGE_TEXT VARCHAR2(255 CHAR),
        COMMENTS VARCHAR2(50 CHAR),
        ENTERED_DATE DATE,
        SENT_DATE DATE,
        R_STATUS VARCHAR2(1 CHAR) NOT NULL,
        BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
        MESSAGE_TEXT_2 VARCHAR2(255 CHAR),
        REPORT_TYPE VARCHAR2(20 CHAR),
        PRIMARY_LOGINS VARCHAR2(200 CHAR),
        CC_LOGINS VARCHAR2(1000 CHAR),
        CC_EMAIL_ADDR VARCHAR2(255 CHAR),
        MESSAGE_MTSN NUMBER(10,0) NOT NULL,
        RECIPNT_EMAIL_ADDR2 VARCHAR2(255 CHAR),
		CC_EMAIL_ADDR2 VARCHAR2(255 CHAR),
		DOCUMENT_SN NUMBER(10,0),
		G_EMAIL_MSG_WEB_PK NUMBER(10,0) NOT NULL,
		SITE_CODE VARCHAR2(15 CHAR),
		CONTENT CLOB,
		SUBJECT VARCHAR2(255 CHAR),
		FROM_EMAIL VARCHAR2(100 CHAR)
	  )';

      Execute Immediate
      'ALTER TABLE G_EMAIL_MSG_WEB ADD CONSTRAINT G_EMAIL_MSG_WEB_PK PRIMARY KEY (G_EMAIL_MSG_WEB_PK)';

      Execute Immediate
      'CREATE UNIQUE INDEX G_EMAIL_MSG_WEB001 ON G_EMAIL_MSG_WEB (MSG_ID, BUSINESS_UNIT)';

      Execute Immediate
      'CREATE SEQUENCE G_EMAIL_MSG_WEB_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';

      Execute Immediate
      'CREATE OR REPLACE TRIGGER G_EMAIL_MSG_WEB_TRG BEFORE INSERT ON G_EMAIL_MSG_WEB FOR EACH ROW WHEN ((NEW.G_EMAIL_MSG_WEB_PK IS NULL) OR (NEW.G_EMAIL_MSG_WEB_PK = 0)) BEGIN :NEW.G_EMAIL_MSG_WEB_PK := G_EMAIL_MSG_WEB_SEQ.NEXTVAL; END;';
	  exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;

      ------------------------------------------------------------------------
      --This EXECUTE MUST be here to prevent this batch from running again
      ------------------------------------------------------------------------
      update_end_step(filename);
      commit;

    end;
  End If;
END;
/
Exit;	