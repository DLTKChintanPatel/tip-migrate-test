/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/18/2020
   versions: WEB
      issue: 
       desc: Drop column from table NC_TYPE_EXT and NC_TYPE_EXT_HIST
 New Fields: 	
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200318b';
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
		  Execute Immediate 'ALTER TABLE NC_TYPE_EXT DROP COLUMN PO_VALIDATE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
	
		BEGIN
		  Execute Immediate 'ALTER TABLE NC_TYPE_EXT DROP COLUMN NC_RELEASE_VALIDATE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;

		BEGIN
		  Execute Immediate 'ALTER TABLE NC_TYPE_EXT_HIST DROP COLUMN PO_VALIDATE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
	  
		BEGIN
		  Execute Immediate 'ALTER TABLE NC_TYPE_EXT_HIST DROP COLUMN NC_RELEASE_VALIDATE';
		EXCEPTION
		  WHEN column_not_exists THEN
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
