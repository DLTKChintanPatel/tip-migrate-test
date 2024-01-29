/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: rjs
       date: 03/18/2020
   versions: 
      issue: 39455
       desc: defaulting change event num
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200318c';
  res := update_begin_step(filename, '10.0.0.11');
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
	  update g_work_orders set change_event_num = 0 where change_event_num is null;
	  update g_work_orders_audit set change_event_num = 0 where change_event_num is null;
	  update g_work_order_operation_steps set change_event_num = 0 where change_event_num is null;
	  update sn_spec_instructions set change_event_num = 0 where change_event_num is null;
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