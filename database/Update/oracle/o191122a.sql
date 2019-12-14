/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj
       date: 11/22/2019
   versions: 10.0.0.08
      issue: 38318
       desc: put the Skill Level at first position in query builder quick find
 New Fields:
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191122a';
  res := update_begin_step(filename, '10.0.0.08');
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
	  'update q_type_quickfield
		set q_order = 1
		where q_type = ''TM_CLS''
		and q_field_id = 672';
		
      Execute Immediate
	  'update q_type_quickfield
		set q_order = 2
		where q_type = ''TM_CLS''
		and q_field_id = 670';

	  Execute Immediate
	  'update q_type_quickfield
		set q_order = 3
		where q_type = ''TM_CLS''
		and q_field_id = 671';			
	  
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