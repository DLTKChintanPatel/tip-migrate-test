/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/22/2019
    versions: 7.10.10
      issue: 35655
       desc: Add Export Classification fields to AC_EXPORT_LICENSE and AUDIT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190722a';
  res := update_begin_step(filename, '7.10.10');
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
		'alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_US varchar2(50 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_UK varchar2(50 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_US varchar2(50 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
      
	  BEGIN
		Execute Immediate
		'alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_UK varchar2(50 char)';  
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