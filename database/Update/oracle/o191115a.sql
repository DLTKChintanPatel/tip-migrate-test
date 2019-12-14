/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/15/2019
   versions: 10.0.0.07
      issue: 38336
       desc: Add two fields to query builder for RI 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191115a';
  res := update_begin_step(filename, '10.0.0.07');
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
	  'delete from q_type_fields where q_type = ''RI'' and q_field_id in (342, 161)';
	  
	  Execute Immediate
	  'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  12, 342, ''RI_INFO_GROUP'', ''text'')';
	  
	  Execute Immediate
	  'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 112, 161, ''RI_INFO_GROUP'', ''date'')';	  
	  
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