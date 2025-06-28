/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/27/2019
    versions: WEB
      issue: 
       desc: Add additional fields to the G_HOST_VENDOR... tables for capturing errors
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190827d';
  res := update_begin_step(filename, '7.10.11');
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
		'ALTER TABLE G_HOST_VENDOR_COMMODITY_STATUS ADD ERROR_CODE NUMBER(1,0)'; 
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_HOST_VENDOR_COMMODITY_STATUS ADD ERROR_MSG clob';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_HOST_VENDOR_PART_STATUS ADD ERROR_CODE NUMBER(1,0)';  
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