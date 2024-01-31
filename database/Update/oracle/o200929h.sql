/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/29/2020
   versions: 10.0.0.15
   issue: TWJ-1017
   desc: ADD NEW Q_CHOICE for checkbox type
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o200929h';
  res := update_begin_step(filename, '10.0.0.15');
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
		select count(1) INTO cnt from q_choice where op_id = 241 and q_order = 3 and q_value = 'E';
		IF cnt < 1 THEN
		BEGIN
			insert into q_choice (op_id, q_order, q_value, display_key) values(241, 3, 'E', 'EITHER');
		End;
		END IF;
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