/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/27/2022
   versions: 10.0.0.17
   issue: TWJ-8646
   desc:  Create new INDEX in SFE_CLOCK table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o221027a';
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
	  -- ---------------------------------------------------------------------

    BEGIN
       EXECUTE IMMEDIATE
          'CREATE INDEX SFE_CLOCK003 ON SFE_CLOCK (LOGINID, CLOCK_SN, BUSINESS_UNIT)';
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