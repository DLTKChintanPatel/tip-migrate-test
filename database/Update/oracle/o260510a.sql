/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: mwi
       date: 05/10/2026
   versions: 10.19.12
      issue: 2647570
       desc: Populate ChangeEvent field where it is null
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o260510a';
  res := update_begin_step(filename, '10.19.12');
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
	  
	  UPDATE IP_SAMP_LEVEL 
	  SET CHANGE_EVENT = CHANGE_DATE
	  WHERE CHANGE_EVENT IS NULL;
	
	  UPDATE RI_SAMP_LEVEL 
	  SET CHANGE_EVENT = CHANGE_DATE
	  WHERE CHANGE_EVENT IS NULL;
	  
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