/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-5822
       desc: New Table CM_APPR
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210913o';
  res := update_begin_step(filename, '10.0.0.16');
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
		'CREATE TABLE CM_APPR (
            CM_APPR_PK NUMBER(10,0) NOT NULL,
            CMSN NUMBER(10,0) NOT NULL,
            PRESP VARCHAR2(8 char) NOT NULL,
            REVISION VARCHAR2(2 char) NOT NULL,
            DATETIME_APPR DATE,
            APPROVEDBY VARCHAR2(8 char),
            APPROVAL_STATUS VARCHAR2(3 char),
            ASMNT_ORDER NUMBER(10,0),
            BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
            LINKED_APPR_GROUP VARCHAR2(8 char),
            CONSTRAINT CM_APPR_PK PRIMARY KEY (CM_APPR_PK)
          )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE INDEX CM_APPR001 ON CM_APPR (CMSN,PRESP,REVISION,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  CM_APPR_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER CM_APPR_TRG
			BEFORE INSERT ON CM_APPR
			FOR EACH ROW
			 WHEN ((NEW.CM_APPR_PK IS NULL) OR (NEW.CM_APPR_PK < 1)) BEGIN
			  :NEW.CM_APPR_PK := CM_APPR_SEQ.NEXTVAL;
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