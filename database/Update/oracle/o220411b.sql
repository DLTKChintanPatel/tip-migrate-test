/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
    date: 04/11/2022
   versions: 10.0.0.17
      issue: TWJ-7863
      desc: Increase length of INVENTORY_ITEM_NUMBER for table SN_UPPER_LEVEL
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
			Execute Immediate 'ALTER TABLE SN_UPPER_LEVEL MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(101 CHAR)';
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