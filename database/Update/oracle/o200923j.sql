/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: WEB
      issue: TWJ-1803
       desc: New Table APQ_APPROVALS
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
  filename := 'o200923j';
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
		'CREATE TABLE APQ_APPROVALS (
			APQ_APPROVALS_PK NUMBER(10,0) NOT NULL,
			APQ_TYPE vARCHAR2(2 char) NOT NULL,
			GROUP_ID vARCHAR2(8 char) NOT NULL,
			ASMNT_ORDER NUMBER(10,0),
			BUSINESS_UNIT vARCHAR2(3 char) NOT NULL,
			ORIG_BUSINESS_UNIT vARCHAR2(3 char) NOT NULL,
			LOCATE_CODE vARCHAR2(60 char),
			DATE_MODIFIED DATE,
			WHO_MODIFIED vARCHAR2(8 char),
			CONSTRAINT APQ_APPROVALS_PK PRIMARY KEY (APQ_APPROVALS_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX APQ_APPROVALS001 ON APQ_APPROVALS (APQ_TYPE,GROUP_ID,LOCATE_CODE,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  APQ_APPROVALS_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER APQ_APPROVALS_TRG
			BEFORE INSERT ON APQ_APPROVALS
			FOR EACH ROW
			 WHEN ((NEW.APQ_APPROVALS_PK IS NULL) OR (NEW.APQ_APPROVALS_PK < 1)) BEGIN
			  :NEW.APQ_APPROVALS_PK := APQ_APPROVALS_SEQ.NEXTVAL;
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