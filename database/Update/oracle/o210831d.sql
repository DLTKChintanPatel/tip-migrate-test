/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/31/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: New columns ALW_OVERRIDE_CA_REQ and ALLOW_CA_DOCUMENT_CREATION in tables RSK_PWADMIN
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210831d';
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
        
      BEGIN
		Execute Immediate 'ALTER TABLE RSK_PWADMIN ADD ALW_OVERRIDE_CA_REQ VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
      
	  BEGIN
		Execute Immediate 'ALTER TABLE RSK_PWADMIN ADD ALLOW_CA_DOCUMENT_CREATION VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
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
