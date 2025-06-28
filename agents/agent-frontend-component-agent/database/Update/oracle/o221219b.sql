/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 12/19/2022
   versions: 10.0.0.17
   issue: TWJ-5403
   desc:  Create unique index on PERSONNEL_ID of TM_PERSONNEL table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o221219b';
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
        'DROP INDEX TM_PERSONNEL002';
      EXCEPTION
      WHEN object_not_exists THEN
        NULL;
    END;

		BEGIN
			execute immediate 
                'CREATE UNIQUE INDEX TM_PERSONNEL002 ON TM_PERSONNEL (PERSONNEL_ID)';
		    EXCEPTION
		    WHEN object_exists THEN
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