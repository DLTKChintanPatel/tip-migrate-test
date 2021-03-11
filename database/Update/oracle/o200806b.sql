/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/06/2020
   versions: 10.0.0.14
      issue: TWJ-162
       desc: Increase length of PREV_LEVEL for table RI_SAMP_LEVEL
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200806b';
  res := update_begin_step(filename, '10.0.0.14');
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
		'ALTER TABLE RI_SAMP_LEVEL MODIFY PREV_LEVEL VARCHAR2(20 CHAR)';

		Execute Immediate
		'ALTER TABLE RI_SAMP_LEVEL_HIST MODIFY PREV_LEVEL VARCHAR2(20 CHAR)';
	  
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