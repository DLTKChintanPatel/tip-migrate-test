/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 12/12/2022
   versions: 10.0.0.17
   issue: TWJ-7598
   desc: Update Q_FIELD_ID field in Q_TYPE_QUICKFIELD table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  
BEGIN
  filename := 'o221212a';
  res := update_begin_step(filename, '10.0.0.17');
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
		Execute Immediate
		'UPDATE Q_TYPE_QUICKFIELD SET Q_FIELD_ID = 874 WHERE Q_TYPE = ''MANUFAC_PLAN'' and Q_FIELD_ID = 879';  
      EXCEPTION
      WHEN column_not_exists THEN
        NULL;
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