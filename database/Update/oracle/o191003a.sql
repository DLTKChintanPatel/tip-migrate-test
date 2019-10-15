/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 10/03/2019
   versions: 10.0.0.06
      issue: 36591
       desc: Drop the index (applicable only for oracle database)
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  COUNT_INDEXES   INTEGER;
BEGIN
  filename := 'o191003a';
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
	  SELECT COUNT ( * )
		 INTO COUNT_INDEXES
		 FROM USER_INDEXES
		WHERE INDEX_NAME = 'SN_CUSTOM_DATA001';
	   IF COUNT_INDEXES > 0
	   THEN
		  EXECUTE IMMEDIATE 'DROP INDEX SN_CUSTOM_DATA001';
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