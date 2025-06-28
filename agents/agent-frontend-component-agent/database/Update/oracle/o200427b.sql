/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/27/2020
   versions: 10.0.0.12
      issue: TQ-2345
       desc: Add REVISION_CHANGED column in sepcific instruction extension table
*/

set serveroutput on;
set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200427b';
  res := update_begin_step(filename, '10.0.0.12');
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
        Execute Immediate 'ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT ADD RECORD_CHANGED VARCHAR2(1 CHAR) DEFAULT ''F'' NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

      Execute Immediate 'UPDATE SN_SPEC_INSTRUCTIONS_EXT SET RECORD_CHANGED = ''F'' WHERE RECORD_CHANGED IS NULL';

  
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