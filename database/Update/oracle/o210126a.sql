/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 01/26/2021
   versions: 10.0.0.15
   issue: TWJ-1682
   desc: Add null constraint for PERSONNEL_ID column in STG_PERSONNEL_BUM_JOB column
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  
BEGIN
  filename := 'o210126a';
  res := update_begin_step(filename, '10.0.0.15');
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
	  -- No script for Oracle needed. Only for SQL Server environment. 
	  --Hence this section is intentionally left blank.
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