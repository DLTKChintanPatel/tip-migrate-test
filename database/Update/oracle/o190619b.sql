/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 06/19/2019
   versions: WEB
      issue: 
       desc: Rename column PROJECT_ID to HOST_PROJECT_ID 
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -957);
BEGIN
  filename := 'o190619b';
  res := update_begin_step(filename, '7.10.9');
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
	  begin
		Execute IMMEDIATE 'ALTER TABLE G_PROJECT RENAME COLUMN PROJECT_ID TO HOST_PROJECT_ID';
		exception
		WHEN already_exists THEN
		NULL;
	  end;
	  
	  Execute Immediate
	  'ALTER TABLE G_PROJECT MODIFY HOST_PROJECT_ID number(10, 0)';
	  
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