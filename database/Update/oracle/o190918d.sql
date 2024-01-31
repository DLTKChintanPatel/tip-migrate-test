/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/18/2019
    versions: WEB
      issue: 
       desc: Add Contract, Priority Rating, and Project to TCM_INVENTORY
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190918d';
  res := update_begin_step(filename, '10.0.0.06');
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
		'ALTER TABLE TCM_INVENTORY ADD CONTRACT VARCHAR2(130 CHAR)'; 
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE TCM_INVENTORY ADD PRIORITY_RATING VARCHAR2(30 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE TCM_INVENTORY ADD PROJECT VARCHAR2(50 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE TCM_INVENTORY_HIST ADD CONTRACT VARCHAR2(130 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE TCM_INVENTORY_HIST ADD PRIORITY_RATING VARCHAR2(30 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE TCM_INVENTORY_HIST ADD PROJECT VARCHAR2(50 CHAR)';  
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