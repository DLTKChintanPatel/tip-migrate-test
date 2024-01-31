/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/19/2022
   versions: 10.0.0.17
      issue: TWJ-8802
       desc: Clear Host Order Number from RI_TRANSACT and RI_TRANSACT_HIST table if associated RI_RECORD is not host traceable
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
  column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o221219c';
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
    
    -- For RI_TRANSACT table
     BEGIN
      MERGE INTO RI_TRANSACT 
			USING RI_RECORD
			ON (RI_TRANSACT.RECEIVER_NUM = RI_RECORD.RECEIVER_NUM AND RI_TRANSACT.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT)
			WHEN MATCHED THEN UPDATE SET RI_TRANSACT.HOST_ORDER_NUMBER = NULL 
			WHERE RI_RECORD.TRACE_FROM_HOST IS NULL
      AND RI_TRANSACT.HOST_ORDER_NUMBER IS NOT NULL;
        EXCEPTION
		  WHEN column_not_exists THEN NULL;
     END;


    -- For RI_TRANSACT_HIST table
     BEGIN
      MERGE INTO RI_TRANSACT_HIST
			USING RI_RECORD
			ON (RI_TRANSACT_HIST.RECEIVER_NUM = RI_RECORD.RECEIVER_NUM AND RI_TRANSACT_HIST.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT)
			WHEN MATCHED THEN UPDATE SET RI_TRANSACT_HIST.HOST_ORDER_NUMBER = NULL 
			WHERE RI_RECORD.TRACE_FROM_HOST IS NULL
      AND RI_TRANSACT_HIST.HOST_ORDER_NUMBER IS NOT NULL;
        EXCEPTION
		  WHEN column_not_exists THEN NULL;
     END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
      update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;