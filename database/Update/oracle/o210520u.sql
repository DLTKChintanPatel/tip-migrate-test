/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/17/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: New Table FME_TASK_PLAN_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210520u';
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
		'CREATE TABLE FME_TASK_PLAN_HIST (
			TPSN NUMBER(10,0) NOT NULL,
			FMESN NUMBER(10,0) NOT NULL,
            BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
            ITEM VARCHAR2(255 CHAR),
            FUNCTIONS VARCHAR2(255 CHAR),
            REQUIREMENTS VARCHAR2(255 CHAR),
            FAILURE_MODE VARCHAR2(255 CHAR),
            EFFECTS VARCHAR2(255 CHAR),
            SEVERITY NUMBER(10, 0),
            CLASS VARCHAR2(1 CHAR),
            CAUSES VARCHAR2(255 CHAR),
            PREVENTION_CONTROL VARCHAR2(255 CHAR),
            OCCURRENCE NUMBER(10, 0),
            DETECTION_CONTROL VARCHAR2(255 CHAR),
            DETECTION NUMBER(10, 0),
            CA_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
            CANUMBER VARCHAR2(10 CHAR),
            RPN NUMBER(10, 0),
            ACTION VARCHAR2(255 CHAR),
            RE_EVAL_SEVERITY NUMBER(10, 0),
            RE_EVAL_OCCURRENCE NUMBER(10, 0),
            RE_EVAL_DETECTION NUMBER(10, 0),
            RE_EVAL_RPN NUMBER(10, 0),
            TASK_COMPLETE VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
            DATE_COMPLETED DATE,
            COMPLETED_BY VARCHAR2(8 CHAR),
            REVISION NUMBER(10, 0) NOT NULL,
            WHO_MODIFIED VARCHAR2(8 CHAR),
            DATE_MODIFIED DATE,
            ASSIGN_TO VARCHAR2(8 CHAR),
            DATE_ACTION_DUE DATE,
            DATE_EXTENDED DATE,
            EXTENDED_BY VARCHAR2(8 CHAR),
            NEXT_ESC_DATE DATE,
			LAST_ESC_DATE DATE,
            LAST_ESC_LOGINID VARCHAR2(8 CHAR),
            TASK_SEQUENCE NUMBER(10, 0),
            ESCSN NUMBER(10, 0),
			FME_TASK_PLAN_PK NUMBER(10,0) NOT NULL,
			FME_TASK_PLAN_HIST_PK NUMBER(10,0) NOT NULL,
			CONSTRAINT FME_TASK_PLAN_HIST_PK PRIMARY KEY (FME_TASK_PLAN_HIST_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX FME_TASK_PLAN_HIST001 ON FME_TASK_PLAN_HIST (TPSN, BUSINESS_UNIT, REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  "FME_TASK_PLAN_HIST_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER FME_TASK_PLAN_HIST_TRG
			BEFORE INSERT ON FME_TASK_PLAN_HIST
			FOR EACH ROW
			 WHEN ((NEW.FME_TASK_PLAN_HIST_PK IS NULL) OR (NEW.FME_TASK_PLAN_HIST_PK < 1)) BEGIN
			  :NEW.FME_TASK_PLAN_HIST_PK := FME_TASK_PLAN_HIST_SEQ.NEXTVAL;
			END;';
  EXCEPTION
	  WHEN object_exists THEN
		NULL;
	  WHEN editionable_error THEN
    NULL;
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
