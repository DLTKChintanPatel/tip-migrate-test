/*
   Quality Database ModIfication SQL Script
   Copyright (C) Deltek + TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 03/30/2023
   versions: 10.0.0.17
      issue: TWJ-9542
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o230330a';
  res := update_BEGIN_step(filename, '10.0.0.17');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		select count(1) into res from q_type_quickfield where q_type = 'GT_AT' and Q_FIELD_ID = 566;
		if res = 0 then
			insert into q_type_quickfield (q_type, q_field_id, q_op_group_name, modal_name, q_order) values('GT_AT', 566, 'textfind', 'locationFindForm', 5);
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