/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/30/2020
   versions: 10.0.0.15
      issue: TWJ-783
       desc: New Table APQ_CUSTOM_DATA
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200930a';
  res := update_begin_step(filename, '10.0.0.15');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

	BEGIN
	  Execute Immediate
		'CREATE TABLE APQ_CUSTOM_DATA (
      APQ_CUSTOM_DATA_PK NUMBER(10,0) NOT NULL,
      TEXT_VALUE VARCHAR2(255 CHAR) NULL,
      NUMBER_VALUE NUMBER(14,4) NULL,
      DATE_VALUE DATE NULL,
      TEXT_MTSN NUMBER(10,0) NOT NULL,
      ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
      START_TIME DATE NULL,
      END_TIME DATE NULL,
      ELAPSED_TIME NUMBER(10,0) NULL,
      WHO_MODIFIED VARCHAR2(8 CHAR) NULL,
      DATE_MODIFIED DATE NULL,
      REVISION NUMBER(10,0) NOT NULL,
      APQSN NUMBER(10,0) NOT NULL,
      SCREEN_NAME VARCHAR2(80 CHAR) NOT NULL,
      G_UI_ELEMENTS_FK NUMBER(10,0) NOT NULL,
      ELEMENT_ID NUMBER(10,0) NOT NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      CONSTRAINT APQ_CUSTOM_DATA_PK PRIMARY KEY (APQ_CUSTOM_DATA_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE APQ_CUSTOM_DATA_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER APQ_CUSTOM_DATA_TRG BEFORE INSERT ON APQ_CUSTOM_DATA FOR EACH ROW 
		WHEN ((NEW.APQ_CUSTOM_DATA_PK IS NULL) OR (NEW.APQ_CUSTOM_DATA_PK < 1)) BEGIN :NEW.APQ_CUSTOM_DATA_PK := APQ_CUSTOM_DATA_SEQ.NEXTVAL; END;';
    EXCEPTION
      WHEN editionable_error THEN 
      NULL;
	END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/
Exit;