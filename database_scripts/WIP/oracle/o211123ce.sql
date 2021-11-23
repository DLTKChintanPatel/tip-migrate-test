/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index SN_CUSTOM_DATA001, SN_CUSTOM_DATA002 on table SN_CUSTOM_DATA
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211123ce';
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
			execute immediate 'CREATE INDEX SN_CUSTOM_DATA001 ON SN_CUSTOM_DATA (BUSINESS_UNIT, ELEMENT_ID, R_STATUS, REVISION, SCREEN_NAME, SNSN)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'CREATE INDEX SN_CUSTOM_DATA002 ON SN_CUSTOM_DATA (BUSINESS_UNIT, ELEMENT_ID, R_STATUS, REVISION, SCREEN_NAME, SERIAL_NUM, SN_TRANS_HIST_SNSN, SNSN)';
		EXCEPTION
		  WHEN object_exists THEN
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