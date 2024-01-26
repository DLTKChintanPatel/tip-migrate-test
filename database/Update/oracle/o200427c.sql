/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 04/27/2020
   versions: 10.0.0.12
      issue: 40532
       desc: add product sub group to query builder
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200427c';
  res := update_begin_step(filename, '10.0.0.12');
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

	  BEGIN
		insert into q_field (id, display_key, grouping_key, q_op_group_name, db_field, force_upper) 
		values (894, 'PRODUCT_SUB_GROUP', 'NC_INFO_GROUP', 'text', 'NONCONFORM.PRODUCT_SUBGROUP', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
		insert into q_type_fields  (q_type, q_field_id, q_order) 
		values ('NC', 894, 37);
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