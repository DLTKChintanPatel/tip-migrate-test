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
  v_rocord_exists number := 0;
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
	  Select count(*) into v_rocord_exists from q_type_quickfield where q_type = 'MANUFAC_PLAN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'delete from q_type_quickfield where q_type = ''MANUFAC_PLAN''';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 822;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(822, ''PART_NUMBER'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PART_NUMBER'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 822 and Q_TYPE = 'MANUFAC_PLAN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 822, 1)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 823;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(823, ''PLAN_NUMBER'', ''MANUFAC_PLAN_INFO_GROUP'', ''number'', ''G_MANUFACTURING_PLAN.PLAN_NUMBER'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 823 and Q_TYPE = 'MANUFAC_PLAN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 823, 2)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 824;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(824, ''PLANNING_APPROVAL_TYPE'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 824 and Q_TYPE = 'MANUFAC_PLAN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 824, 3)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 825;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(825, ''PART_REVISION'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PART_REVISION'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 825 and Q_TYPE = 'MANUFAC_PLAN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 825, 4)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 826;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(826, ''PLAN_APPROVAL_STATUS'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 826 and Q_TYPE = 'MANUFAC_PLAN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 826, 5)';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 827;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(827, ''PLANNING_TYPE'', ''MANUFAC_PLAN_INFO_GROUP'', ''text'', ''G_MANUFACTURING_PLAN.PLANNING_TYPE'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 827 and Q_TYPE = 'MANUFAC_PLAN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES(''MANUFAC_PLAN'', 827, 6)';
	  end if;
	  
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