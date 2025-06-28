/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Change type code name and size
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190805a';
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
		  Execute Immediate 'ALTER TABLE DM_TYPE_EXT DROP COLUMN TYPE_CODE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
	  
	  BEGIN
		  Execute Immediate 'ALTER TABLE DM_TYPE_EXT_HIST DROP COLUMN TYPE_CODE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE DM_TYPE_EXT ADD DM_TYPE_CODE VARCHAR2(30 char) NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE DM_TYPE_EXT_HIST ADD DM_TYPE_CODE VARCHAR2(30 char) NOT NULL';  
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
