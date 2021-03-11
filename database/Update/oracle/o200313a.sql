/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/13/2020
   versions: WEB
      issue: 
       desc: Add RESTRICT_ACCESS_AUDIT_TRAIL and RESTRICT_ACCESS_LABEL_PRINT in table AC_SECURITY_GROUP_EXT
 New Fields: 	
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200313a';
  res := update_begin_step(filename, '10.0.0.11');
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
		'ALTER TABLE AC_SECURITY_GROUP_EXT ADD RESTRICT_ACCESS_AUDIT_TRAIL VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
		Execute Immediate
		'ALTER TABLE AC_SECURITY_GROUP_EXT ADD RESTRICT_ACCESS_LABEL_PRINT VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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