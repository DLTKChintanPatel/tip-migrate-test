/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2020
   versions: 10.0.0.15
      issue: TWJ-1022
       desc: Add new item in Q_JOIN for CA Query Builder
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o201124a';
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

    select count(1) INTO cnt from q_join where join_table = 'CORRECT' and q_type = 'CA' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('CORRECT', 'CA', 'LEFT JOIN CA_ASSOCIATED_PARTS ON (CORRECT.CASN = CA_ASSOCIATED_PARTS.CASN)', 1);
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