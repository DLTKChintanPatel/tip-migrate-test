/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/19/2024
   versions: 10.18.2
   issue: 1980313
   desc:  Placeholder script file to trigger DB Updater to migrate SR Attachments to SR_CRIT_ATTACH and SR_GRP_TO_ATTACH
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240619b';
  res := update_begin_step(filename, '10.18.2');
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
	  	  
	    -- Placeholder script file to trigger DB Updater to migrate SR Attachments to SR_CRIT_ATTACH and SR_GRP_TO_ATTACH
		  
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