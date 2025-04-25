/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: WEB
      issue: TWJ-1803
       desc: Add APQ_TYPE_RPT_TYPE_REL Table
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
  filename := 'o200923m';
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
		'CREATE TABLE APQ_TYPE_RPT_TYPE_REL (
			APQ_TYPE_RPT_TYPE_REL_PK NUMBER(10,0) NOT NULL,
			APQ_TYPE VARCHAR2(2 char) NOT NULL,
			APQ_RPT_TYPE VARCHAR2(20 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			CONSTRAINT APQ_TYPE_RPT_TYPE_REL_PK PRIMARY KEY (APQ_TYPE_RPT_TYPE_REL_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX APQ_TYPE_RPT_TYPE_REL001 ON APQ_TYPE_RPT_TYPE_REL (APQ_TYPE,APQ_RPT_TYPE,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  APQ_TYPE_RPT_TYPE_REL_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER APQ_TYPE_RPT_TYPE_REL_TRG
			BEFORE INSERT ON APQ_TYPE_RPT_TYPE_REL
			FOR EACH ROW
			 WHEN ((NEW.APQ_TYPE_RPT_TYPE_REL_PK IS NULL) OR (NEW.APQ_TYPE_RPT_TYPE_REL_PK < 1)) BEGIN
			  :NEW.APQ_TYPE_RPT_TYPE_REL_PK := APQ_TYPE_RPT_TYPE_REL_SEQ.NEXTVAL;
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