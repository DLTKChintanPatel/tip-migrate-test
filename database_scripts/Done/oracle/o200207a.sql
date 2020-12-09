/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/06/2020
   versions: 10.0.0.10
      issue: 39596
       desc: Added to new fields in G_CONTRACT for showing Date Revised in Project to Plan Approval List
 New Fields: REVISED_BY , DATE_REVISED	
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200207a';
  res := update_begin_step(filename, '10.0.0.10');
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
		  'ALTER TABLE G_CONTRACT ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_CONTRACT ADD DATE_REVISED DATE NULL';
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
