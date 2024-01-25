/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: pkk
       date: 04/02/2020
   versions: 10.0.0.11
      issue: 40431
       desc: Add UL work order and lot code to SN_TC quick find
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200402b';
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
	  
	  update q_field set display_key = 'UL_WORK_ORDER' where id = 699;
	  update q_field set display_key = 'UL_LOT_CODE' where id = 700;
	  
	  update q_type_quickfield set q_order = 5 where q_type = 'SN_TC' and q_field_id = 725;
	  update q_type_quickfield set q_order = 6 where q_type = 'SN_TC' and q_field_id = 726;
	  
	  BEGIN
	    insert into q_type_quickfield (q_type, q_field_id, q_order) values ( 'SN_TC', 699, 3);
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
	    insert into q_type_quickfield (q_type, q_field_id, q_order) values ( 'SN_TC', 700, 4);
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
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