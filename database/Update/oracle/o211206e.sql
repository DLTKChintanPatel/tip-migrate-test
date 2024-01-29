/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: 10.0.0.16
      issue: TWJ-6284
       desc: Increase length of LL_CUST_CODE for table STG_BOM_LOWER, SN_BOM_LOWER
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o211206e';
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
			Execute Immediate 'ALTER TABLE STG_BOM_LOWER MODIFY LL_CUST_CODE VARCHAR2(20 CHAR)';
			EXCEPTION
				WHEN column_not_exists THEN
					NULL;
	    END;
		
		BEGIN
			Execute Immediate 'ALTER TABLE SN_BOM_LOWER MODIFY LL_CUST_CODE VARCHAR2(20 CHAR)';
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