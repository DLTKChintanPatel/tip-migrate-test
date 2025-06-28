/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/06/2019
   versions: WEB
      issue: TQ-1936
       desc: New Table SFE_BATCH_TO_SERIAL_NUMS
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
  filename := 'o200306e';
  res := update_begin_step(filename, '10.0.0.11');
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
		'CREATE TABLE SFE_BATCH_TO_SERIAL_NUMS (
			SFE_BATCH_TO_SERIAL_NUMS_PK NUMBER(10,0) NOT NULL,
			SFE_BATCH_RECORDS_PK NUMBER(10,0) NOT NULL,
			G_SERIAL_ASSIGN_PK NUMBER(10,0) NOT NULL,
			R_STATUS VARCHAR2(1 char) NOT NULL,
			DATE_MODIFIED date NOT NULL,
			WHO_MODIFIED VARCHAR2(8 char) NOT NULL,
			CONSTRAINT SFE_BATCH_TO_SERIAL_NUMS_PK PRIMARY KEY(SFE_BATCH_TO_SERIAL_NUMS_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE SFE_BATCH_TO_SERIAL_NUMS_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE OR REPLACE TRIGGER SFE_BATCH_TO_SERIAL_NUMS_TRG BEFORE INSERT ON SFE_BATCH_TO_SERIAL_NUMS FOR EACH ROW 
		WHEN ((NEW.SFE_BATCH_TO_SERIAL_NUMS_PK IS NULL) OR (NEW.SFE_BATCH_TO_SERIAL_NUMS_PK < 1)) BEGIN :NEW.SFE_BATCH_TO_SERIAL_NUMS_PK := SFE_BATCH_TO_SERIAL_NUMS_SEQ.NEXTVAL; END;';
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