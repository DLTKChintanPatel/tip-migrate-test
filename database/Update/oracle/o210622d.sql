/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 06/22/2021
   versions: 10.0.0.16
   issue: TWJ-5248
   desc: Change MSG column data type varchar2 to CLOB in MSG_JOB table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  
BEGIN
  filename := 'o210622d';
  res := update_begin_step(filename, '10.0.0.16');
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

		Execute Immediate 'ALTER TABLE MSG_JOB ADD TMP_MSG CLOB';
		
		Execute Immediate 'UPDATE MSG_JOB SET TMP_MSG = MSG';
		
		Execute Immediate 'ALTER TABLE MSG_JOB DROP COLUMN MSG';
		
		Execute Immediate 'ALTER TABLE MSG_JOB RENAME COLUMN TMP_MSG TO MSG';
		
		Execute Immediate 'ALTER TABLE MSG_JOB MODIFY MSG NOT NULL';
	 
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