/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 14/10/2020
   versions: 10.0.0.15
   issue: TWJ-1846
   desc: ADD Task Assign to at APQ query builder
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201014a';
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
  	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
            values (955, 'TASK_ASSIGNED_TO', 'APQ_INFO_GROUP', 'text', 'APQ_TASK_PLAN.ASSIGN_TO', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
  
      BEGIN	
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
            VALUES ('APQ', 955, 1, null, 'textfind');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
  
      BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) 
            VALUES ('APQ_TASK_PLAN', 'APQ', 1, 'JOIN (SELECT DISTINCT APQSN, BUSINESS_UNIT, ASSIGN_TO FROM APQ_TASK_PLAN WHERE (COMPLETED_BY IS NULL OR COMPLETED_BY = '''')) APQ_TASK_PLAN ON APQ_RECORD.APQSN = APQ_TASK_PLAN.APQSN AND APQ_RECORD.BUSINESS_UNIT = APQ_TASK_PLAN.BUSINESS_UNIT');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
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
