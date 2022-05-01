/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Chintan
    date: 05/01/2022
   versions: 10.0.0.17
      issue: TWJ-7953
      desc: Increase length of LL_CUST_CODE and LL_ORDER for table SN_LOWER_LEVEL
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o220411b';
  res := update_begin_step(filename, '10.0.0.17');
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
			Execute Immediate 'ALTER TABLE SN_LOWER_LEVEL MODIFY LL_CUST_CODE VARCHAR2(20 CHAR)';
			EXCEPTION
				WHEN column_not_exists THEN
					NULL;
	    END;
		
		BEGIN
			Execute Immediate 'ALTER TABLE SN_LOWER_LEVEL MODIFY LL_ORDER NUMBER(13,6) NOT NULL';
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