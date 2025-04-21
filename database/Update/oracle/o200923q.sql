/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-1803
       desc: New Table APQ_GRP_TO_ATTACH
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
  filename := 'o200923q';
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
		'CREATE TABLE APQ_GRP_TO_ATTACH (
      ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
      AT_SN NUMBER(10,0) NOT NULL,
      AT_REV NUMBER(10,0) NOT NULL,
      R_STATUS VARCHAR2(1) NOT NULL,
      BUSINESS_UNIT VARCHAR2(3) NOT NULL,
      APQ_GRP_TO_ATTACH_PK NUMBER(10,0) NOT NULL,
      CONSTRAINT APQ_GRP_TO_ATTACH_PK PRIMARY KEY (APQ_GRP_TO_ATTACH_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	BEGIN
	  Execute Immediate
		'CREATE UNIQUE INDEX APQ_GRP_TO_ATTACH01 ON APQ_GRP_TO_ATTACH (  AT_SN  , ATTACHMENT_GRP  , BUSINESS_UNIT  )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	BEGIN
	  Execute Immediate
		'CREATE INDEX APQ_GRP_TO_ATTACH02 ON APQ_GRP_TO_ATTACH (  AT_SN  , AT_REV  , ATTACHMENT_GRP  )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	BEGIN
	  Execute Immediate
		'CREATE INDEX APQ_GRP_TO_ATTACH03 ON APQ_GRP_TO_ATTACH (  ATTACHMENT_GRP  )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE APQ_GRP_TO_ATTACH_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER APQ_GRP_TO_ATTACH_TRG BEFORE INSERT ON APQ_GRP_TO_ATTACH FOR EACH ROW 
		WHEN ((NEW.APQ_GRP_TO_ATTACH_PK IS NULL) OR (NEW.APQ_GRP_TO_ATTACH_PK < 1)) BEGIN :NEW.APQ_GRP_TO_ATTACH_PK := APQ_GRP_TO_ATTACH_SEQ.NEXTVAL; END;';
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