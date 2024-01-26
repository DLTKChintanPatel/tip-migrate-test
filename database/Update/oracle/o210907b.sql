/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: mwi
       date: 09/07/2021
   versions: 10.0.0.16
      issue: TWJ-5470
       desc: Add CH Type, Complaint Code, Tracking Number to CH quick find
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210907b';
  res := update_begin_step(filename, '10.0.0.16');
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
	  
	  update q_type_quickfield set q_order = 8 where q_type = 'CH' and q_field_id = 1251;
	  update q_type_quickfield set q_order = 7 where q_type = 'CH' and q_field_id = 479;
	  update q_type_quickfield set q_order = 6 where q_type = 'CH' and q_field_id = 475;
	  update q_type_quickfield set q_order = 5 where q_type = 'CH' and q_field_id = 444;
	  
	  BEGIN
	    insert into q_type_quickfield (q_type, q_field_id, q_order) values ('CH', 441, 3);
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
	    insert into q_type_quickfield (q_type, q_field_id, q_order) values ('CH', 486, 4);
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
	    insert into q_type_quickfield (q_type, q_field_id, q_order) values ('CH', 512, 9);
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