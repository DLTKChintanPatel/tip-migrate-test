/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: TIP Tech
   date: 01/07/2021
   versions: 10.0.0.15
   issue: TWJ-1948
   desc: ADD DM TaskPlan to Query builder
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210107a';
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
            values (1006, 'TASK_ASSIGNED_TO', 'DM_INFO_GROUP', 'text', 'G_TASK_PLAN.ASSIGN_TO', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
  
      BEGIN	
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
            VALUES ('DM', 1006, 1, null, 'textfind');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
  
      BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) 
            VALUES ('G_TASK_PLAN', 'DM', 1, 'JOIN (SELECT DISTINCT SN, BUSINESS_UNIT, ASSIGN_TO FROM G_TASK_PLAN WHERE (VERIFIED_BY IS NULL OR VERIFIED_BY = '''')) G_TASK_PLAN ON  DM_DOCUMENT.DMSN = G_TASK_PLAN.SN AND DM_DOCUMENT.BUSINESS_UNIT = G_TASK_PLAN.BUSINESS_UNIT');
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