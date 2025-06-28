	/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg
       date: 09/14/2022
   versions: 10.0.0.17
      issue: TWJ-8319
       desc: Populates new column SFE_CLOCK_ON_AUTO_PROMPT with default value of 'T'.
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
BEGIN
  filename := 'o220914a';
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
			execute immediate 'UPDATE G_BUSINESS_UNIT_EXT SET SFE_CLOCK_ON_AUTO_PROMPT=''T''';
		END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;