/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 07/30/2025
   versions: 10.19.5
      issue: Fix incorrect version in SQL_UPDATE table
       desc: Update version from '17.7' to '10.17.7' and filename 'o240404' to 'o240404a'
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o250730b';
  res := update_begin_step(filename, '10.19.5');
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
	  
	  -- Update incorrect version '17.7' to '10.17.7' and filename for o240404 script
	  UPDATE SQL_UPDATE 
	  SET VERSION = '10.17.7',
	      UPDATE_FILENAME = 'o240404a'
	  WHERE UPDATE_FILENAME = 'o240404' 
	    AND VERSION = '17.7';
	  
	  dbms_output.put_line('Updated version from 17.7 to 10.17.7 and filename from o240404 to o240404a');
	  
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