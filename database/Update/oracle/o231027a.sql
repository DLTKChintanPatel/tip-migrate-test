/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 10/27/2023
   versions: 10.18
   issue: 2026591
   desc:  Add column  'TARGET', 'SPEC_MIN', 'SPEC_MAX'  in GT_CAL_RESULT table.
*/



DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o231027a';
  res := update_begin_step(filename, '10.18');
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
			EXECUTE IMMEDIATE 'ALTER TABLE GT_CAL_RESULT ADD TARGET NUMBER(13,6)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		 BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_CAL_RESULT ADD SPEC_MIN NUMBER(13,6)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
		
		 BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_CAL_RESULT ADD SPEC_MAX NUMBER(13,6)';
			EXCEPTION
				WHEN column_exists THEN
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