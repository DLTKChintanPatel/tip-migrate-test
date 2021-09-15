/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/15/2021
   versions: WEB
      issue: TWJ-5843
       desc: New Table CM_TASK_PLAN_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210915b';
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
		'CREATE TABLE CM_TASK_PLAN_HIST (
			TPSN NUMBER(10,0) NOT NULL,
			PARENT_TPSN NUMBER(10,0) NOT NULL,
			CMSN NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			TASK_CODE VARCHAR2(10 char),
			TASK_DESC VARCHAR2(50 char),
			TASK_PLAN_MTSN NUMBER(10,0),
			ATTACH_GRP_TASK_PLAN NUMBER(10,0) NOT NULL,
			IS_TASK_PLAN_TEXT_REVISED VARCHAR2(1 char) NOT NULL,
			TASK_COMPLETE VARCHAR2(1 char) NOT NULL,
			DATE_COMPLETED DATE,
			COMPLETED_BY VARCHAR2(8 char),
			INSPECT_COMPLETE VARCHAR2(1 char) NOT NULL,
			DATE_INSPECTED DATE,
			INSPECTED_BY VARCHAR2(8 char),
			REVISION NUMBER(10,0) NOT NULL,
			WHO_MODIFIED VARCHAR2(8 char),
			DATE_MODIFIED DATE,
			TASK_ID NUMBER(10,0),
			PREDECESSOR_ID NUMBER(10,0),
			ASSIGN_TO VARCHAR2(8 char),
			DATE_ACTION_DUE DATE,
			DATE_EXTENDED DATE,
			EXTENDED_BY VARCHAR2(8 char),
			NEXT_ESC_DATE DATE,
			LAST_ESC_LOGINID VARCHAR2(8 char),
			TASK_SEQUENCE NUMBER(10,0),
			RESULT_MTSN NUMBER(10,0),
			ATTACH_GRP_RESULT NUMBER(10,0) NOT NULL,
			IS_RESULT_TEXT_REVISED VARCHAR2(1 char) NOT NULL,
			ESCSN NUMBER(10,0),
			IS_HEADER VARCHAR2(1 char) NOT NULL,
			PERCENT_COMPLETE NUMBER (4, 1),
			SCHEDULED_START_DATE DATE,
			RISK_ASSESSMENT_LEVEL VARCHAR2(20 char),
			OCCURRENCE NUMBER(10, 0),
			ORGANIZATION NUMBER(10, 0),
			EFFECTIVENESS NUMBER(10, 0),
			DAYS_REQUIRED NUMBER(4, 0),
			RISK_DESC VARCHAR2(60 char),
			RISK_MITIGATIONS VARCHAR2(60 char),
			SCHEDULE_STATUS VARCHAR2(8 char),
			RISK_ASSESSMENT_REQ varchar2(1 char) DEFAULT ''F'' NOT NULL,
			CM_TASK_PLAN_PK NUMBER(10,0) NOT NULL,
			CM_TASK_PLAN_HIST_PK NUMBER(10,0) NOT NULL,
			CONSTRAINT CM_TASK_PLAN_HIST_PK PRIMARY KEY (CM_TASK_PLAN_HIST_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX CM_TASK_PLAN_HIST001 ON CM_TASK_PLAN_HIST (TPSN, BUSINESS_UNIT, REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  "CM_TASK_PLAN_HIST_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER CM_TASK_PLAN_HIST_TRG
			BEFORE INSERT ON CM_TASK_PLAN_HIST
			FOR EACH ROW
			 WHEN ((NEW.CM_TASK_PLAN_HIST_PK IS NULL) OR (NEW.CM_TASK_PLAN_HIST_PK < 1)) BEGIN
			  :NEW.CM_TASK_PLAN_HIST_PK := CM_TASK_PLAN_HIST_SEQ.NEXTVAL;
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