/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index on table SN_SPEC_INSTRUCTIONS, SN_SPEC_INSTRUCTIONS_EXT, SN_TRANS_CURR, SN_TRANS_CURR_AUDIT, SN_TRANS_HIST
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211124p';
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
		--SN_SPEC_INSTRUCTIONS
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS004 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, OPERATION_CODE, PART_NUMBER, STEP_ORDER, STEP_ORDER_SUB, R_STATUS)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS005 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, OPERATION_CODE, SPEC_INST_REV, STEP_ORDER, STEP_ORDER_SUB, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS006 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, R_STATUS)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS007 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, R_STATUS, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS008 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, SPEC_INST_REV, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS009 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, SPEC_INST_SN, CHANGE_EVENT_NUM)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS010 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, SPEC_INST_SN, R_STATUS)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS011 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS012 ON SN_SPEC_INSTRUCTIONS (BUSINESS_UNIT, OPERATION_CODE, PART_NUMBER, PART_REVISION, R_STATUS, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SN_SPEC_INSTRUCTIONS_EXT
		BEGIN
			execute immediate 'CREATE INDEX SN_SPEC_INSTRUCTIONS_EXT002 ON SN_SPEC_INSTRUCTIONS_EXT (PLAN_NUMBER, PLAN_REVISION)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SN_TRANS_CURR
		BEGIN
			execute immediate 'CREATE INDEX SN_TRANS_CURR006 ON SN_TRANS_CURR (BUSINESS_UNIT, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SN_TRANS_CURR_AUDIT
		BEGIN
			execute immediate 'CREATE INDEX SN_TRANS_CURR_AUDIT003 ON SN_TRANS_CURR_AUDIT (BUSINESS_UNIT, REVISION, SERIALNUM, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SN_TRANS_HIST
		BEGIN
			execute immediate 'CREATE INDEX SNTRANSHIST007 ON SN_TRANS_HIST (BUSINESS_UNIT, OPERATOR, PART_NUMBER, STEP_ORDER, STEP_ORDER_SUB)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SNTRANSHIST008 ON SN_TRANS_HIST (BUSINESS_UNIT, DATE_CODE_QUANTITY, PART_NUMBER, R_STATUS, STEP_ORDER, STEP_ORDER_SUB, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SNTRANSHIST009 ON SN_TRANS_HIST (BUSINESS_UNIT, DEFECTNUM, DESIGNATE, PART_NUMBER, SERIALNUM)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SNTRANSHIST010 ON SN_TRANS_HIST (BUSINESS_UNIT, OPERATION, STEP_ORDER, STEP_ORDER_SUB, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SNTRANSHIST011 ON SN_TRANS_HIST (ACCEPTED, BUSINESS_UNIT, OPERATION, PART_NUMBER, SERIALNUM, STEP_ORDER, STEP_ORDER_SUB, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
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