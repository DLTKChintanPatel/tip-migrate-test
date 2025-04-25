/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/07/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New Table RSK_TYPE_TASK_PLAN_TMPLT
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210519l';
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
	'CREATE TABLE RSK_TYPE_TASK_PLAN_TMPLT (
			RSK_TYPE_TASK_PLAN_TMPLT_PK numeric(10,0) NOT NULL,
			RSK_TYPE VARCHAR2(2) NOT NULL,
			TEMPLATE_NAME VARCHAR2(30) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3) NOT NULL,
			CONSTRAINT RSK_TYPE_TASK_PLAN_TMPLT_PK PRIMARY KEY (RSK_TYPE_TASK_PLAN_TMPLT_PK)
        )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;


	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX RSK_TYPE_TASK_PLAN_TMPLT001 ON RSK_TYPE_TASK_PLAN_TMPLT (RSK_TYPE,TEMPLATE_NAME,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;


	BEGIN
	  Execute Immediate 'CREATE SEQUENCE RSK_TYPE_TASK_PLAN_TMPLT_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER RSK_TYPE_TASK_PLAN_TMPLT_TRG BEFORE INSERT ON RSK_TYPE_TASK_PLAN_TMPLT FOR EACH ROW
		WHEN ((NEW.RSK_TYPE_TASK_PLAN_TMPLT_PK IS NULL) OR (NEW.RSK_TYPE_TASK_PLAN_TMPLT_PK < 1)) BEGIN :NEW.RSK_TYPE_TASK_PLAN_TMPLT_PK := RSK_TYPE_TASK_PLAN_TMPLT_SEQ.NEXTVAL; END;';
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