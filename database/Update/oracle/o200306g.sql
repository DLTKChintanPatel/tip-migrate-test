/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/06/2020
      issue: TQ-1936
       desc: create table OP_TIME_LAPSE_BATCH_REL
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
  filename := 'o200306g';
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
		'CREATE TABLE OP_TIME_LAPSE_BATCH_REL (
			OP_TIME_LAPSE_BATCH_REL_PK number(10,0) NOT NULL,
			OPERATION_TIME_LAPSE_DATA_PK number(10,0) NOT NULL,
			BATCH_NUMBER varchar2(3 char) NOT NULL,
			OP_COLLECTION_BATCH_NUMBER varchar2(3 char) NOT NULL,
			R_STATUS varchar2(1 char) NOT NULL,
			DATE_MODIFIED date NOT NULL,
			WHO_MODIFIED varchar2(8 char) NOT NULL,
			SNSN number(10,0) NOT NULL,
			CONSTRAINT OP_TIME_LAPSE_BATCH_REL_PK PRIMARY KEY (OP_TIME_LAPSE_BATCH_REL_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  OP_TIME_LAPSE_BATCH_REL_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE OR REPLACE TRIGGER OP_TIME_LAPSE_BATCH_REL_TRG BEFORE INSERT ON OP_TIME_LAPSE_BATCH_REL FOR EACH ROW  WHEN ((NEW.OP_TIME_LAPSE_BATCH_REL_PK IS NULL) OR (NEW.OP_TIME_LAPSE_BATCH_REL_PK < 1)) BEGIN :NEW.OP_TIME_LAPSE_BATCH_REL_PK := OP_TIME_LAPSE_BATCH_REL_SEQ.NEXTVAL; END;';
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