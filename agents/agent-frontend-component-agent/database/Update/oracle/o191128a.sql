/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/25/2019
   versions: WEB
      issue: TQ-1530
       desc: Add ALLOW_PROCESS_PRERELEASE_TCM column for G_OPERATION_EXT table
 New Fields: PLAN_APPROVAL_STATUS
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191128a';
  res := update_begin_step(filename, '10.0.0.08');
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
		  Execute Immediate
          'ALTER TABLE G_OPERATION_EXT ADD ALLOW_PROCESS_PRERELEASE_TCM VARCHAR2(1 CHAR)';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	    END;
		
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