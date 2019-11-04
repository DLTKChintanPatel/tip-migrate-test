/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/17/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add additional items for Query Builder
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190717a';
  res := update_begin_step(filename, '7.10.10');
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
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (840, ''ASSIGNED_TO'', ''NC_INFO_GROUP'', ''text'', ''NC_TASK_PLAN.ASSIGN_TO'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (841, ''ASSIGNED_TO'', ''CA_INFO_GROUP'', ''text'', ''CA_TASK_PLAN.ASSIGN_TO'')';
	  
      Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''NC'', 840, 1)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''CA'', 841, 1)';
	  
	  Execute Immediate
	  'INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES (''NC_TASK_PLAN'', ''NC'', 1, ''JOIN (SELECT DISTINCT NC_TASK_PLAN.NCSN, NC_TASK_PLAN.BUSINESS_UNIT, NC_TASK_PLAN.ASSIGN_TO FROM NC_TASK_PLAN  WHERE NC_TASK_PLAN.TASK_COMPLETE = ''''F'''') NC_TASK_PLAN ON NONCONFORM.NCSN = NC_TASK_PLAN.NCSN AND NONCONFORM.BUSINESS_UNIT = NC_TASK_PLAN.BUSINESS_UNIT'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES (''CA_TASK_PLAN'', ''CA'', 1, ''JOIN (SELECT DISTINCT CA_TASK_PLAN.CASN, CA_TASK_PLAN.BUSINESS_UNIT, CA_TASK_PLAN.ASSIGN_TO FROM CA_TASK_PLAN WHERE  (CA_TASK_PLAN.VERIFIED_BY IS NULL OR CA_TASK_PLAN.VERIFIED_BY = '''''''')) CA_TASK_PLAN ON CORRECT.CASN = CA_TASK_PLAN.CASN AND CORRECT.BUSINESS_UNIT = CA_TASK_PLAN.BUSINESS_UNIT'')';
	  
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