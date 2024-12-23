/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/28/2024
    versions: 10.19
      issue: 1980366, 2255557
       desc: Fixing the name of an executed script in SQL_UPDATE table for Oracle DB(s)
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
	correctScriptNameExists NUMBER;
  res NUMBER;
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o200106a';
  res := update_begin_step(filename, '10.19');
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

		SELECT COUNT(*) INTO correctScriptNameExists FROM SQL_UPDATE WHERE UPDATE_FILENAME = 'o200107b';
		IF correctScriptNameExists = 0 THEN
      BEGIN
			  Execute Immediate
			  'UPDATE SQL_UPDATE SET UPDATE_FILENAME=''o200107b'' WHERE UPDATE_FILENAME=''m200107b''';
		  EXCEPTION
			  WHEN table_not_exists THEN
			  NULL;
		  END;
    END IF;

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