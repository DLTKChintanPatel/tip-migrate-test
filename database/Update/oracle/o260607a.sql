/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: mwi
       date: 06/07/2026
   versions: 10.20
      issue: 2690125
       desc: Add index to improve query performance
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  index_set_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_set_exist, -1408);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o260607a';
  res := update_begin_step(filename, '10.20');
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
	    Execute Immediate 'CREATE INDEX IDX_AC_EXPORT_LICENSE_DETAIL_PART_NUMBER_COUNTRY_CODE ON AC_EXPORT_LICENSE_DETAIL (PART_NUMBER, COUNTRY_CODE)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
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