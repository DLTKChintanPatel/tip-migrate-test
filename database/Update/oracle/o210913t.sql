/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-5854
       desc: New Table CM_CHANGE_PRIORITY
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210913t';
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
		'CREATE TABLE CM_CHANGE_PRIORITY (
			CHANGE_PRIORITY VARCHAR2(20 CHAR) NOT NULL,
			CHANGE_PRIORITY_DESC VARCHAR2(255 CHAR),
			REVISED_BY VARCHAR2(8 CHAR),
			DATE_REVISED DATE,
			R_STATUS VARCHAR2(1 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			CM_CHANGE_PRIORITY_PK NUMBER(10,0) NOT NULL,
			CONSTRAINT CM_CHANGE_PRIORITY_PK PRIMARY KEY (CM_CHANGE_PRIORITY_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE UNIQUE INDEX CM_CHANGE_PRIORITY001 ON CM_CHANGE_PRIORITY (CHANGE_PRIORITY, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  "CM_CHANGE_PRIORITY_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER CM_CHANGE_PRIORITY_TRG
			BEFORE INSERT ON CM_CHANGE_PRIORITY
			FOR EACH ROW
			 WHEN ((NEW.CM_CHANGE_PRIORITY_PK IS NULL) OR (NEW.CM_CHANGE_PRIORITY_PK < 1)) BEGIN
			  :NEW.CM_CHANGE_PRIORITY_PK := CM_CHANGE_PRIORITY_SEQ.NEXTVAL;
			END;';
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