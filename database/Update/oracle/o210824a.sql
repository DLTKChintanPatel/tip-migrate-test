/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 08/013/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Updating RSK Task Plan Table	
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210824a';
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
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN FUNCTIONS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN REQUIREMENTS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN FAILURE_MODE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN EFFECTS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN CLASS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN CAUSES';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN DETECTION_CONTROL';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN DETECTION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
			
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN RPN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN RE_EVAL_SEVERITY';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN RE_EVAL_OCCURRENCE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN RE_EVAL_DETECTION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN RE_EVAL_RPN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN SEVERITY';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD RISK VARCHAR2(30 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD PT_AREAS_OF_IMP VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD SEVERITY VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD LIKELIHOOD VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD RISK_IMPACT VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD RISK_RATIO NUMBER(10, 0)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_SEVERITY VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_LIKELIHOOD VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_RISK_IMPACT VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD RE_EVAL_RISK_RATIO NUMBER(10, 0)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN ADD OWNER VARCHAR2(8 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN PREVENTION_CONTROL';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN DROP COLUMN OCCURRENCE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		-- History 
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN FUNCTIONS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN REQUIREMENTS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN FAILURE_MODE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN EFFECTS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN CLASS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN CAUSES';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN DETECTION_CONTROL';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN DETECTION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN OCCURRENCE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RPN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RE_EVAL_SEVERITY';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RE_EVAL_OCCURRENCE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RE_EVAL_DETECTION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN RE_EVAL_RPN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN SEVERITY';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD RISK VARCHAR2(30 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD PT_AREAS_OF_IMP VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD SEVERITY VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD LIKELIHOOD VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD RISK_IMPACT VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD RISK_RATIO NUMBER(10, 0)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_SEVERITY VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_LIKELIHOOD VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_RISK_IMPACT VARCHAR2(25 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD RE_EVAL_RISK_RATIO NUMBER(10, 0)';
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN_HIST DROP COLUMN PREVENTION_CONTROL';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE RSK_TASK_PLAN_HIST ADD OWNER VARCHAR2(8 CHAR)';
		EXCEPTION
			WHEN column_exists THEN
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
