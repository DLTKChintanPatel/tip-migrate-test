/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add new query builder entries. 
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190509l';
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
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD)  SELECT 805, ''PART_NUMBER'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PART_NUMBER'' FROM DUAL WHERE NOT EXISTS (select 1 from Q_FIELD where ID = 805)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''MANUFAC_PLAN'', 805, 1 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''MANUFAC_PLAN'' AND Q_FIELD_ID = 805)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) SELECT 806, ''PLAN_NUMBER'', ''MANUFAC_PLAN_INFO_GROUP'', ''number'', ''G_MANUFACTURING_PLAN.PLAN_NUMBER'' FROM DUAL WHERE NOT EXISTS (select 1 from Q_FIELD where ID = 806)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''MANUFAC_PLAN'', 806, 2 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''MANUFAC_PLAN'' AND Q_FIELD_ID = 806)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) SELECT 807, ''PLANNING_APPROVAL_TYPE'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE'' FROM DUAL WHERE NOT EXISTS (select 1 from Q_FIELD where ID = 807)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''MANUFAC_PLAN'', 807, 3 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''MANUFAC_PLAN'' AND Q_FIELD_ID = 807)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) SELECT 808, ''PART_REVISION'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PART_REVISION'' FROM DUAL WHERE NOT EXISTS (select 1 from Q_FIELD where ID = 808)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''MANUFAC_PLAN'', 808, 4 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''MANUFAC_PLAN'' AND Q_FIELD_ID = 808)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) SELECT 809, ''PLAN_APPROVAL_STATUS'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS'' FROM DUAL WHERE NOT EXISTS (select 1 from Q_FIELD where ID = 809)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''MANUFAC_PLAN'', 809, 5 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''MANUFAC_PLAN'' AND Q_FIELD_ID = 809)';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) SELECT 810, ''PLANNING_TYPE'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLANNING_TYPE'' FROM DUAL WHERE NOT EXISTS (select 1 from Q_FIELD where ID = 810)';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) SELECT ''MANUFAC_PLAN'', 810, 6 FROM DUAL WHERE NOT EXISTS (select 1 from Q_TYPE_QUICKFIELD where Q_TYPE = ''MANUFAC_PLAN'' AND Q_FIELD_ID = 810)';
	  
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