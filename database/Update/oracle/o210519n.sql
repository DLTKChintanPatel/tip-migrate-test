/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/19/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New Table RSK_APPROVALS
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210519n';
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
		'CREATE TABLE RSK_APPROVALS (
			RSK_APPROVALS_PK NUMBER(10,0) NOT NULL,
			RSK_TYPE VARCHAR2(2 char) NOT NULL,
			GROUP_ID VARCHAR2(8 char) NOT NULL,
			ASMNT_ORDER NUMBER(10,0),
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			ORIG_BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			LOCATE_CODE VARCHAR2(60 char),
			DATE_MODIFIED DATE,
			WHO_MODIFIED VARCHAR2(8 char),
			CONSTRAINT RSK_APPROVALS_PK PRIMARY KEY (RSK_APPROVALS_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX RSK_APPROVALS001 ON RSK_APPROVALS (RSK_TYPE,GROUP_ID,LOCATE_CODE,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  RSK_APPROVALS_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER RSK_APPROVALS_TRG
			BEFORE INSERT ON RSK_APPROVALS
			FOR EACH ROW
			 WHEN ((NEW.RSK_APPROVALS_PK IS NULL) OR (NEW.RSK_APPROVALS_PK < 1)) BEGIN
			  :NEW.RSK_APPROVALS_PK := RSK_APPROVALS_SEQ.NEXTVAL;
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
