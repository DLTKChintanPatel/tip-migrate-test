/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/27/2019
    versions: WEB
      issue: 37726
       desc: Add field and type_fields so inspection status can be part of the saved query
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190827c';
  res := update_begin_step(filename, '7.10.11');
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
	  Select count(*) into v_rocord_exists from q_field where ID = 871;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (871, ''INSPECTION_STATUS'', ''IP_GROUP'', ''inspStatus'', ''IP_RECORD.INSP_STATUS'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from q_type_fields where (q_type = 'IP' AND q_field_id = 871);
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 12, 871, ''IP_GROUP'', ''inspStatus'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from q_type_fields where (q_type = 'RI' AND q_field_id = 868);
	  if (v_rocord_exists = 0) then
		  Execute Immediate
		  'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 185, 868, ''RI_INFO_GROUP'', ''inspStatus'')';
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