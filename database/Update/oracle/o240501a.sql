/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: TIP Onsite
       date: 05/01/2024
   versions: 10.18.1
      issue: BUG 2127023
       desc: Increase the length of the CUSTOMER_STATE column in the CH_IDENTIFICATION, CH_IDENTIFICATION_AUDIT tables to 60 characters  
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o240501a';
  res := update_begin_step(filename, '10.18.1');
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
		Execute Immediate 'ALTER TABLE CH_IDENTIFICATION MODIFY CUSTOMER_STATE VARCHAR2(60)';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	BEGIN
		Execute Immediate 'ALTER TABLE CH_IDENTIFICATION_AUDIT MODIFY CUSTOMER_STATE VARCHAR2(60)';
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

Exit;