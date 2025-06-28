/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 11/06/2020
   versions: 10.0.0.15
      issue: TWJ-1626
       desc: Updated APPLIES_TO_FRACAS fields to be tfOnly rather than trueOnly.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201106e';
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

	  UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'tfOnly' where ID = 209 and DISPLAY_KEY = 'APPLIES_TO_FRACAS';

	  UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'tfOnly' where ID = 275 and DISPLAY_KEY = 'APPLIES_TO_FRACAS';

	  UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'tfOnly' where ID = 436 and DISPLAY_KEY = 'APPLIES_TO_FRACAS';
  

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