/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis.
   date: 07/01/2021
   versions: 10.0.0.16
   issue: TWJ-1454
   desc: Increased MRP_VERSION column length to 50 in G_INTERFACE_PROFILE and G_BUSINESS_UNIT table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210701c';
  res := update_begin_step(filename, '10.0.0.16');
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
		   Execute Immediate 'ALTER TABLE G_INTERFACE_PROFILE MODIFY MRP_VERSION VARCHAR2(50 CHAR)';
      EXCEPTION
          WHEN column_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		   Execute Immediate 'ALTER TABLE G_BUSINESS_UNIT MODIFY MRP_VERSION VARCHAR2(50 CHAR)';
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