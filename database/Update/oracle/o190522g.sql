/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/22/2019
   versions: 7.10.9
      issue: 
       desc: Added a dropdown item 'Item Number' in query builder for 'Inventory Master' screen.
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190522g';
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
      Select count(*) into v_rocord_exists from q_type_fields where q_type = 'TCM' and q_field_id = 748;
      if (v_rocord_exists = 0) then
        Execute Immediate
        'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values(''TCM'', 23, 748, ''TCM_INFO_GROUP'')';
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