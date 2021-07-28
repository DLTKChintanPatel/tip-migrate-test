/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/27/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add new columns RISK_EVAL_ACCEPTABLE, RISK_EVAL_TOLERABLE,RISK_EVAL_UNDESIRABLE,RISK_EVAL_INTOLERABLE,RISK_EVAL_RARE,
                             RISK_EVAL_IMPROBABLE,RISK_EVAL_POSSIBLE,RISK_EVAL_PROBABLE,RISK_PRIORITY_SPEC_RATIO
 */

set serveroutput on;
DECLARE
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210727c';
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
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_ACCEPTABLE NUMBER(10, 0)  NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_TOLERABLE NUMBER(10, 0) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_UNDESIRABLE NUMBER(10, 0) NULL ';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_INTOLERABLE NUMBER(10, 0) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_RARE NUMBER(10, 0) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_IMPROBABLE NUMBER(10, 0) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_POSSIBLE NUMBER(10, 0) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_EVAL_PROBABLE NUMBER(10, 0) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_SPEC_RATIO NUMBER(10, 0) NULL';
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
