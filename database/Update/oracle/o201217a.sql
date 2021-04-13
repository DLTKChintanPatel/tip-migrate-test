/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/14/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_REPAIR_ORDER and STG_WORK_CENTER table fields
*/

set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201217a';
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
		execute immediate 
		'ALTER TABLE G_AUDIT MODIFY SESSION_NAME VARCHAR2(255 CHAR)';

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