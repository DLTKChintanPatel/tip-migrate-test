/*
   Quality Database Modification SQL Script
   Copyright (C) DELTEK + TIP Technologies, Inc. 1989-2024
    mods by: Noah Ratzburg
       date: 03/04/2024
   versions: WEB
      issue: 2062767
       desc: Update G_SAMPLE_PLANS TIP_DEFAULT field. Default for TIP_DEFAULT should be 'F' not NULL.
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240304a';
  res := update_begin_step(filename, '10.0.0.18.1');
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
	  
		UPDATE G_SAMPLE_PLANS
		SET TIP_DEFAULT = 'F'
		WHERE TIP_DEFAULT IS NULL;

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