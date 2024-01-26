/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/22/2019
      issue: 1587
       desc: N/A
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191226b';
  res := update_begin_step(filename, '10.0.0.09');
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
		  'ALTER TABLE IM_MATERIAL_ALLOCATION ADD SUPPRESS_MAT_ALLOC_TO_HOST VARCHAR2(1 CHAR) DEFAULT ''F''';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	    END;
		
		Execute Immediate
		'UPDATE IM_MATERIAL_ALLOCATION SET SUPPRESS_MAT_ALLOC_TO_HOST = ''F'' WHERE SUPPRESS_MAT_ALLOC_TO_HOST IS NULL';
		
		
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