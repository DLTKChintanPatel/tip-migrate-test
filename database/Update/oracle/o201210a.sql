/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 12/08/2020
   versions: 10.0.0.15
      issue: TWJ-1755
       desc: Removing Frequency type null query and changing use as test station to tf only
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201210a';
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

      BEGIN
        update Q_FIELD set Q_OP_GROUP_NAME = 'tfOnly' WHERE ID = 993;
      END;
	  
	  BEGIN
        delete from Q_OPERATION WHERE ID = 335 AND Q_OP_GROUP_NAME = 'freqType';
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