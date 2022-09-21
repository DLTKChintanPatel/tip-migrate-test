	/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg
       date: 09/20/2022
   versions: 10.0.0.17
      issue: TWJ-8319
       desc: ALLOW_CLOCK_OFF_OTHER_USER no longer allowed to be T when ALLOW_VIEW_ALL_WORK_ORDER_TIME is F.
			 Updating fields accordingly.
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
BEGIN
  filename := 'o220921c';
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
			execute immediate 'UPDATE 
			SFE_PWADMIN
			SET
				SFE_PWADMIN.ALLOW_CLOCK_OFF_OTHER_USER=''F''
			WHERE
				SFE_PWADMIN.ALLOW_VIEW_ALL_WORK_ORDER_TIME=''F''';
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