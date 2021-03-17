/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/17/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: New Table FME_TYPE_TASK_PLAN_TMPLT
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'fme_type_task_plan_tmplt';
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
		'CREATE TABLE FME_TYPE_TASK_PLAN_TMPLT (
			FME_TYPE_TASK_PLAN_TMPLT_PK NUMBER(10,0) NOT NULL,
			FME_TYPE VARCHAR2(2 char) NOT NULL,
			TEMPLATE_NAME VARCHAR2(30 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			CONSTRAINT FME_TYPE_TASK_PLAN_TMPLT_PK PRIMARY KEY (FME_TYPE_TASK_PLAN_TMPLT_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX FME_TYPE_TASK_PLAN_TMPLT001 ON FME_TYPE_TASK_PLAN_TMPLT (FME_TYPE,TEMPLATE_NAME,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  FME_TYPE_TASK_PLAN_TMPLT_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER FME_TYPE_TASK_PLAN_TMPLT_TRG
			BEFORE INSERT ON FME_TYPE_TASK_PLAN_TMPLT
			FOR EACH ROW
			 WHEN ((NEW.FME_TYPE_TASK_PLAN_TMPLT_PK IS NULL) OR (NEW.FME_TYPE_TASK_PLAN_TMPLT_PK < 1)) BEGIN
			  :NEW.FME_TYPE_TASK_PLAN_TMPLT_PK := FME_TYPE_TASK_PLAN_TMPLT_SEQ.NEXTVAL;
			END;';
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