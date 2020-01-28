/*
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 06/24/2019
   versions: 7.10.9
      issue: 
       desc: Add the split_from_nc field to query builder for nc
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190624b';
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
	  
	Select count(*) into v_rocord_exists from q_field where ID = 828;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (828, ''SPLIT_FROM_NC_NUMBER'', ''NC_INFO_GROUP'', ''text'', ''NONCONFORM.SPLIT_FROM_NC'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from q_type_fields where q_field_id = 828;
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 92, 828)';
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