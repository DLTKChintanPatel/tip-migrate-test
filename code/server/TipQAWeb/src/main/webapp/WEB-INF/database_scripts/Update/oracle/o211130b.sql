/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/30/2021
   versions: 10.0.0.16
      issue: TWJ-6072
       desc: Update CONDITIONAL_FORMAT set default NOTIFI_TEMPLT for 'SN', 'TCM_INVENTORY_MASTER', 'TCM_VIEW_TRANSACTION', 'TCM_VIEW_ALLOCATION' module
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	record_exists number := 0;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211130b';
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
			execute immediate 'UPDATE CONDITIONAL_FORMAT SET NOTIFI_TEMPLT = ''Shop Floor Notification'' WHERE NOTIFI_TEMPLT IS NULL AND MODULE_TYPE IN (''SN'', ''TCM_INVENTORY_MASTER'', ''TCM_VIEW_TRANSACTION'', ''TCM_VIEW_ALLOCATION'')';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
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