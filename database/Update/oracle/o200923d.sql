/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-1804
       desc: New Table G_SEC_TO_APQ_TYPE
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
  filename := 'o200923d';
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
		' CREATE TABLE G_SEC_TO_APQ_TYPE (
            SECURITY_GROUP VARCHAR2(10 CHAR) NOT NULL,
            APQ_TYPE VARCHAR2(2 CHAR) NOT NULL,
            BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
            DENY_CREATE VARCHAR2(1 CHAR) NOT NULL,
            DENY_VIEW_EDIT VARCHAR2(1 CHAR) NOT NULL,
            ALLOW_CREATE VARCHAR2(1 CHAR) NOT NULL,
            ALLOW_EDIT VARCHAR2(1 CHAR) NOT NULL,
            ALLOW_VIEW VARCHAR2(1 CHAR) NOT NULL,
            ALLOW_CLOSE VARCHAR2(1 CHAR) NOT NULL,
            G_SEC_TO_APQ_TYPE_PK NUMBER(10,0) NOT NULL,
            WHO_MODIFIED VARCHAR2(8 CHAR),
            DATE_MODIFIED DATE,
            CONSTRAINT G_SEC_TO_APQ_TYPE_PK PRIMARY KEY (G_SEC_TO_APQ_TYPE_PK)
        )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE  UNIQUE INDEX G_SEC_TO_APQ_TYPE001 ON G_SEC_TO_APQ_TYPE (SECURITY_GROUP, APQ_TYPE, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	
	BEGIN
	  Execute Immediate 'CREATE SEQUENCE G_SEC_TO_APQ_TYPE_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER G_SEC_TO_APQ_TYPE_TRG BEFORE INSERT ON G_SEC_TO_APQ_TYPE FOR EACH ROW 
		WHEN ((NEW.G_SEC_TO_APQ_TYPE_PK IS NULL) OR (NEW.G_SEC_TO_APQ_TYPE_PK < 1)) BEGIN :NEW.G_SEC_TO_APQ_TYPE_PK := G_SEC_TO_APQ_TYPE_SEQ.NEXTVAL; END;';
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