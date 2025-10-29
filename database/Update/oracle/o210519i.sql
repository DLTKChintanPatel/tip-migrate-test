/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/07/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add RSK_TYPE_RPT_TYPE_REL Table
*/
DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210519i';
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
	'CREATE TABLE RSK_TYPE_RPT_TYPE_REL (
         RSK_TYPE_RPT_TYPE_REL_PK NUMBER(10,0) NOT NULL,
		 RSK_TYPE VARCHAR2(2 CHAR) NOT NULL,
		 RSK_RPT_TYPE VARCHAR2(20 CHAR) NOT NULL,
		 BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
		 CONSTRAINT RSK_TYPE_RPT_TYPE_REL_PK PRIMARY KEY (RSK_TYPE_RPT_TYPE_REL_PK)
        )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE  UNIQUE INDEX RSK_TYPE_RPT_TYPE_REL001 ON RSK_TYPE_RPT_TYPE_REL (RSK_RPT_TYPE, RSK_TYPE, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	  WHEN column_not_exists THEN
		NULL;
	END;


	BEGIN
	  Execute Immediate 'CREATE SEQUENCE RSK_TYPE_RPT_TYPE_REL_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER RSK_TYPE_RPT_TYPE_REL_TRG BEFORE INSERT ON RSK_TYPE_RPT_TYPE_REL FOR EACH ROW
		WHEN ((NEW.RSK_TYPE_RPT_TYPE_REL_PK IS NULL) OR (NEW.RSK_TYPE_RPT_TYPE_REL_PK < 1)) BEGIN :NEW.RSK_TYPE_RPT_TYPE_REL_PK := RSK_TYPE_RPT_TYPE_REL_SEQ.NEXTVAL; END;';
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