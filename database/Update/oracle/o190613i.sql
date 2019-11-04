/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 06/13/2019
   versions: 7.10.9
      issue: 
       desc: Correct ID numbers for Query Builder
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190613i';
  res := update_begin_step(filename, '7.10.9');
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
	  'delete from q_type_quickfield where q_type = ''MANUFAC_PLAN''';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(822, ''PART_NUMBER'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PART_NUMBER'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 822, 1)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(823, ''PLAN_NUMBER'', ''MANUFAC_PLAN_INFO_GROUP'', ''number'', ''G_MANUFACTURING_PLAN.PLAN_NUMBER'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 823, 2)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(824, ''PLANNING_APPROVAL_TYPE'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 824, 3)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(825, ''PART_REVISION'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PART_REVISION'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 825, 4)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(826, ''PLAN_APPROVAL_STATUS'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 826, 5)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(827, ''PLANNING_TYPE'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLANNING_TYPE'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 827, 6)';
	  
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