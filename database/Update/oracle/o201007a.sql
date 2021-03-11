/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 10/07/2020
   versions: 10.0.0.15
   issue: TWJ-1843
   desc: Update PERCENT_COMPLETE column and Add RISK_DESC and RISK_MITIGATIONS to APQ_TASK_PLAN and APQ_TASK_PLAN_HIST
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201007a';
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
      EXECUTE IMMEDIATE 'ALTER TABLE APQ_TASK_PLAN MODIFY PERCENT_COMPLETE NUMBER(4,1)';
      EXECUTE IMMEDIATE 'ALTER TABLE APQ_TASK_PLAN_HIST MODIFY PERCENT_COMPLETE NUMBER(4,1)';
    END;

    
		  
    BEGIN
          Execute Immediate 'ALTER TABLE APQ_TASK_PLAN ADD RISK_DESC VARCHAR2(60 CHAR)';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
    
    BEGIN
          Execute Immediate 'ALTER TABLE APQ_TASK_PLAN_HIST ADD RISK_DESC VARCHAR2(60 CHAR)';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		  
    BEGIN
          Execute Immediate 'ALTER TABLE APQ_TASK_PLAN ADD RISK_MITIGATIONS VARCHAR2(60 CHAR)';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
    
    BEGIN
          Execute Immediate 'ALTER TABLE APQ_TASK_PLAN_HIST ADD RISK_MITIGATIONS VARCHAR2(60 CHAR)';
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