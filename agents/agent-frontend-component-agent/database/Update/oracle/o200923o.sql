/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/09/2020
   versions: WEB
      issue: TWJ-1803
       desc: Add APQ_MEMO_TEXT Table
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
  filename := 'o200923o';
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
		'CREATE TABLE APQ_MEMO_TEXT (
			MTSN NUMBER(10,0) NOT NULL,
			R_STATUS VARCHAR2(1 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			MEMO_TEXT CLOB,
			APQ_MEMO_TEXT_PK NUMBER(10,0) NOT NULL,
			CONSTRAINT APQ_MEMO_TEXT_PK PRIMARY KEY (APQ_MEMO_TEXT_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX APQ_MEMO_TEXT001 ON APQ_MEMO_TEXT (MTSN, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  APQ_MEMO_TEXT_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER APQ_MEMO_TEXT_TRG
			BEFORE INSERT ON APQ_MEMO_TEXT
			FOR EACH ROW
			 WHEN ((NEW.APQ_MEMO_TEXT_PK IS NULL) OR (NEW.APQ_MEMO_TEXT_PK < 1)) BEGIN
			  :NEW.APQ_MEMO_TEXT_PK := APQ_MEMO_TEXT_SEQ.NEXTVAL;
			END;';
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