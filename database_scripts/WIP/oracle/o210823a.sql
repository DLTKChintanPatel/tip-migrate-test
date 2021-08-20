/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/23/2021
   versions: 10.0.0.16
      issue: TWJ-1741
       desc: Update Max Record Count to 5000 in G_SETUP
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210823a';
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

      UPDATE G_SETUP SET MAX_RECORD_COUNT = 5000 
      WHERE GSETUP_SN = (SELECT max(GSETUP_SN) FROM G_SETUP)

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