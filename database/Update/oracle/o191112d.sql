/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/12/2019
   versions: 10.0.0.07
      issue: 37764
       desc: Add additional fields to the quick find for DM.
 New Fields:
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191112d';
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
	  'delete from q_type_quickfield where q_type = ''DM''';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 402, 1 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 403, 2 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 426, 3 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 424, 4 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 394, 5 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 393, 6 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 398, 7 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 396, 8 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 401, 9 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 400, 10 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 406, 11 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 408, 12 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 409, 13 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 410, 14 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 415, 15 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 414, 16 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 412, 17 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 418, 18 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 419, 19 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 422, 20 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 432, 21 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 433, 22 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 435, 23 )';
	  
	  Execute Immediate
	  'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 434, 24 )';
	  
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