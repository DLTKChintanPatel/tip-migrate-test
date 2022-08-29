/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/29/2022
   versions: 10.0.0.17
      issue: TWJ-7738
       desc: Add new column RISK_PRIORITY_LOW_RE_EVAL_REQ,  RISK_PRIORITY_MED_RE_EVAL_REQ, RISK_PRIORITY_HIGH_RE_EVAL_REQ, RISK_PRIORITY_EXTR_RE_EVAL_REQ in RSK_TYPE
	         and RSK_TYPE_HIST and Add new column RE_EVAL_REQUIRED in RSK_TASK_PLAN and RSK_TASK_PLAN_HIST.
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220829b';
  res := update_begin_step(filename, '10.0.0.17');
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
			execute immediate 'ALTER TABLE RSK_TYPE ADD RISK_PRIORITY_LOW_RE_EVAL_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE ADD RISK_PRIORITY_MED_RE_EVAL_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE ADD RISK_PRIORITY_HIGH_RE_EVAL_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE ADD RISK_PRIORITY_EXTR_RE_EVAL_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_LOW_RE_EVAL_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_MED_RE_EVAL_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_HIGH_RE_EVAL_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_EXTR_RE_EVAL_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

		BEGIN
			execute immediate 'ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

		BEGIN
			execute immediate 'ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;