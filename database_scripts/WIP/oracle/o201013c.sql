/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 13/10/2020
   versions: 10.0.0.15
   issue: TWJ-944
   desc: Rename Display key of Project Priority Rating field
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201013c';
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

      select count(1) into res from Q_FIELD where id = 954;
      if res >= 1 then
        UPDATE Q_FIELD SET DISPLAY_KEY = 'PROJECT_PRIORITY_RATING' WHERE ID = 954;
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