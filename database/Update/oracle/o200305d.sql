/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 03/05/2020
   versions: 10.0.0.11
      issue: 39460
       desc: Add fields to query builder q_type_fields
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200305d';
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

		select count(1) into res from q_type_fields where q_type = 'GT_PR' and Q_FIELD_ID = 886;
		if res = 0 then
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_PR', 23, 886, 'GT_PROCESS_GROUP');
		end if;
		
		select count(1) into res from q_type_fields where q_type = 'GT_PR' and Q_FIELD_ID = 887;
		if res = 0 then
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_PR', 24, 887, 'GT_PROCESS_GROUP');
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