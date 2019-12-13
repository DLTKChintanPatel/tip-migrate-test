/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/12/2019
   versions: 10.0.0.07
      issue: 38383
       desc: Have all values for selection
 New Fields:
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191113a';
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
	  'delete from q_choice where op_id = ''253''';
	  
	  Execute Immediate
	  'insert into q_choice (op_id, q_order, q_value, display_key) values (''253'', 1, ''P'', ''SUB_TIER_PRIMARY'')';
	  
	  Execute Immediate
	  'insert into q_choice (op_id, q_order, q_value, display_key) values (''253'', 2, ''S'', ''SUB_TIER'')';
	  
	  Execute Immediate
	  'insert into q_choice (op_id, q_order, q_value, display_key) values (''253'', 3, ''B'', ''SUB_TIER_BOTH'')';
	  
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