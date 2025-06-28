/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/06/2020
   versions: WEB
      issue: TWJ-1017
       desc: Create a temporary table DM_CUSTOM_DATA_2 and move all DM_CUSTOM_DATA table data to new table
	   		 Finally delete DM_CUSTOM_DATA table and rename DM_CUSTOM_DATA_2 table as DM_CUSTOM_DATA
			 We needed to do that because old table primary key column was not identity column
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
  filename := 'o200106b';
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
	
	--There is no SQL for Oracle, this file number is being used for a SQL Server only correction.
  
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