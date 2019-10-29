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
	  Execute Immediate
	  'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (871, ''INSPECTION_STATUS'', ''IP_GROUP'', ''inspStatus'', ''IP_RECORD.INSP_STATUS'')';
	  
	  Execute Immediate
	  'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 12, 871, ''IP_GROUP'', ''inspStatus'')';
	  
	  Execute Immediate
	  'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 185, 868, ''RI_INFO_GROUP'', ''inspStatus'')';
	  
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