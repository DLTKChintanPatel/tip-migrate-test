/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/02/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: Removing duplicate WHICH_IS_BLANK and TEXT_CONTAINED_IN_LIST query operations.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210802e';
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

      delete from Q_OPERATION where "ID" in (417, 418, 419, 420, 428);
      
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