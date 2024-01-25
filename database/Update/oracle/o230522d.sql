/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: ENOSIS
    date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-4619
      desc: Change data type of QUANTITY field of SFE_BATCH_RECORD and SFE_BATCH_RECORDS_HIST table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o230522d';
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
			Execute Immediate 'ALTER TABLE SFE_BATCH_RECORDS MODIFY QUANTITY NUMBER(14, 4)';
			EXCEPTION
				WHEN column_not_exists THEN
					NULL;
	    END;
		
		BEGIN
			Execute Immediate 'ALTER TABLE SFE_BATCH_RECORDS_HIST MODIFY QUANTITY NUMBER(14, 4)';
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