/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/07/2020
   versions: 10.0.0.15
      issue: TWJ-630
       desc: New Table SR_CUSTOM_DATA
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
  filename := 'o200907b';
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
		'CREATE TABLE SR_CUSTOM_DATA (
			SR_CUSTOM_DATA_PK NUMBER(10,0) NOT NULL,
            TEXT_VALUE VARCHAR2(255 char),
            NUMBER_VALUE NUMBER(14,4),
            DATE_VALUE date,
            TEXT_MTSN NUMBER(10,0) NOT NULL,
            ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
            START_TIME date,
            END_TIME date,
            ELAPSED_TIME NUMBER(10,0),
            WHO_MODIFIED VARCHAR2(8 char),
            DATE_MODIFIED date,
            REVISION NUMBER(10,0) NOT NULL,
            V_NUMBER VARCHAR2(30 char) NOT NULL,
            SCREEN_NAME VARCHAR2(80 char) NOT NULL,
            G_UI_ELEMENTS_FK NUMBER(10,0) NOT NULL,
            ELEMENT_ID NUMBER(10,0) NOT NULL,
            BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			CONSTRAINT SR_CUSTOM_DATA_PK PRIMARY KEY(SR_CUSTOM_DATA_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE SR_CUSTOM_DATA_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER SR_CUSTOM_DATA_TRG BEFORE INSERT ON SR_CUSTOM_DATA FOR EACH ROW 
		WHEN ((NEW.SR_CUSTOM_DATA_PK IS NULL) OR (NEW.SR_CUSTOM_DATA_PK < 1)) BEGIN :NEW.SR_CUSTOM_DATA_PK := SR_CUSTOM_DATA_SEQ.NEXTVAL; END;';
	EXCEPTION
		WHEN editionable_error THEN NULL;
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