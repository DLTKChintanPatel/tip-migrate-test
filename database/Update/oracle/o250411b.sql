/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/25/2025
   versions: 10.19.1
      issue: 2302422
       desc: Updating G_UI_ELEMENTS_REVISION column to NULL in G_UI_RECORDS_TO_ELEMENTS table for the screens where data can be imported.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
  filename := 'o250411b';
  res := update_begin_step(filename, '10.19.1');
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
			UPDATE G_UI_RECORDS_TO_ELEMENTS SET G_UI_ELEMENTS_REVISION = NULL WHERE SCREEN_NAME NOT IN ('shopData', 'specificInstructions', 'specificCriteriaDetail', 'logEvents', 'logEventsViewEvent', 'tcDetail', 'ipCommonCriteriaDetail', 'ipSpecificCriteriaDetail', 'riCommonCriteriaDetail', 'riSpecificCriteriaDetail', 'cmIdentification', 'cmProcessing', 'cmClosure', 'itemMasterPartNumber');
			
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
EXIT;