/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-783
       desc: New Table APQ_AGING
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
  filename := 'o200923f';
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
		'CREATE TABLE APQ_AGING (
      APQSN NUMBER(10,0) NULL,
      ACTION_DATE DATE NULL,
      BEFORE_STAT VARCHAR2(3 CHAR) NULL,
      AFTER_STAT VARCHAR2(3 CHAR) NULL,
      AFTER_RESP VARCHAR2(8 CHAR) NULL,
      AFTER_DEPT VARCHAR2(20 CHAR) NULL,
      ACTION_BY VARCHAR2(8 CHAR) NULL,
      REVISION VARCHAR2(2 CHAR) NULL,
      PREV_ACTION_DATE DATE NULL,
      DELAY_MIN NUMBER(10,0) NULL,
      AGING_MTSN NUMBER(10,0) NULL,
      ATTACHMENT_GRP NUMBER(10,0) NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      APQ_AGING_PK NUMBER(10,0) NOT NULL,
      CONSTRAINT APQ_AGING_PK PRIMARY KEY (APQ_AGING_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	BEGIN
	  Execute Immediate
		'CREATE INDEX APQ_AGING001 ON APQ_AGING ( APQSN, BUSINESS_UNIT )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE APQ_AGING_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER APQ_AGING_TRG BEFORE INSERT ON APQ_AGING FOR EACH ROW 
		WHEN ((NEW.APQ_AGING_PK IS NULL) OR (NEW.APQ_AGING_PK < 1)) BEGIN :NEW.APQ_AGING_PK := APQ_AGING_SEQ.NEXTVAL; END;';
	EXCEPTION
	  WHEN object_exists THEN NULL;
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