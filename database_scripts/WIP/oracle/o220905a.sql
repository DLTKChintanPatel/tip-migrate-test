/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/05/2022
   versions: 10.0.0.17
      issue: TWJ-8237
       desc: 1. Add new column INTERFACE_AGENT_ADMINSTRATOR in AC_PWADMIN table
             2. Add new column ENABLE_AGENT in G_AGENT_OPTIONS table
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220905a';
  res := update_begin_step(filename, '10.0.0.17');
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
			execute immediate 'ALTER TABLE AC_PWADMIN ADD INTERFACE_AGENT_ADMINSTRATOR VARCHAR2(1 CHAR) DEFAULT (''F'')';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;

		BEGIN
			execute immediate 'ALTER TABLE G_AGENT_OPTIONS ADD ENABLE_AGENT VARCHAR2(1 CHAR) DEFAULT (''T'') NOT NULL';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;