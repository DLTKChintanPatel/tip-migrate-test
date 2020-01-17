/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 12/17/2019
   versions: 10.0.0.09
      issue: 39027
       desc: Make change to display_key to differentiate NC/CA assigned to and NC/CA task plan assigned to
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191217a';
  
  res := update_begin_step(filename, '10.0.0.09');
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

		
		Execute Immediate
        'UPDATE Q_FIELD SET DISPLAY_KEY = ''TASK_ASSIGNED_TO'' WHERE ID IN (840, 841)';
		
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