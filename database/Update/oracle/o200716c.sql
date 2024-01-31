/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 15/07/2020
   versions: 10.0.0.14
      issue: TWJ-573
       desc: Add new column MRP_DISPOSITION_CODE in G_BUSINESS_UNIT
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200716c';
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

	  BEGIN
		Execute Immediate
		'ALTER TABLE G_BUSINESS_UNIT ADD MRP_DISPOSITION_CODE VARCHAR2(10 CHAR) DEFAULT ''Accept''';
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