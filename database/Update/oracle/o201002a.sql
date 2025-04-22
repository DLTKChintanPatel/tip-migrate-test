/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/10/2020
   versions: WEB
      issue: TWJ-1842
       desc: New Table APQ_APPR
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
  filename := 'o201002a';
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
		'CREATE TABLE APQ_APPR (
            APQ_APPR_PK NUMBER(10,0) NOT NULL,
            APQSN NUMBER(10,0) NOT NULL,
            PRESP VARCHAR2(8 char) NOT NULL,
            REVISION VARCHAR2(2 char) NOT NULL,
            DATETIME_APPR DATE,
            APPROVEDBY VARCHAR2(8 char),
            APPROVAL_STATUS VARCHAR2(3 char),
            ASMNT_ORDER NUMBER(10,0),
            BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
            LINKED_APPR_GROUP VARCHAR2(8 char),
            CONSTRAINT APQ_APPR_PK PRIMARY KEY (APQ_APPR_PK)
          )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX APQ_APPR001 ON APQ_APPR (APQSN,PRESP,REVISION,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  APQ_APPR_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER APQ_APPR_TRG
			BEFORE INSERT ON APQ_APPR
			FOR EACH ROW
			 WHEN ((NEW.APQ_APPR_PK IS NULL) OR (NEW.APQ_APPR_PK < 1)) BEGIN
			  :NEW.APQ_APPR_PK := APQ_APPR_SEQ.NEXTVAL;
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