/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 08/08/2020
   versions: 10.0.0.14
      issue: TWJ-804
       desc: add find form for skills and instructor (Personnel) for class scheduling
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200808b';
  res := update_begin_step(filename, '10.0.0.14');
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
		
        update q_type_quickfield
        set q_op_group_name = 'textfind', modal_name = 'instructorFindForm'
        where q_type = 'TM_CLS' and q_field_id = 678;
        
        update q_type_fields
        set q_op_group_name = 'textfind', modal_name = 'instructorFindForm'
        where q_type = 'TM_CLS' and q_field_id = 678;
        
        update q_type_quickfield
        set q_op_group_name = 'textfind', modal_name = 'skillLevelFindForm'
        where q_type = 'TM_CLS' and q_field_id = 672;
        
        update q_type_quickfield
        set q_op_group_name = 'textfind', modal_name = 'skillLevelFindForm'
        where q_type = 'TM_CLS' and q_field_id = 672;
        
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
