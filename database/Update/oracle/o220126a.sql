/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/26/2022
   versions: WEB
      issue: TWJ-6513
       desc: Updated Q_FIELD record for Container field.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220126a';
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
	  
      UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'text' WHERE ID = 751 AND DISPLAY_KEY = 'CONTAINER';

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
