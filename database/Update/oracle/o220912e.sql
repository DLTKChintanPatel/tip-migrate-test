/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/12/2022
   versions: 10.0.0.17
      issue: TWJ-7739
       desc: Populate work center for existing values in SCP_SESSION table
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
    column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o220912e';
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
			MERGE into SPC_SESSION 
			USING IP_RECORD
			ON (SPC_SESSION.MOD_LINK_SN = IP_RECORD.IPSN AND SPC_SESSION.BUSINESS_UNIT = IP_RECORD.BUSINESS_UNIT)
			WHEN MATCHED THEN UPDATE SET SPC_SESSION.WORK_CENTER = IP_RECORD.WORK_CENTER 
			WHERE SPC_SESSION.WORK_CENTER IS NULL AND SPC_SESSION.MOD_LINK_FROM = 'IP';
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