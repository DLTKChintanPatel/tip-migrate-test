/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index for tables, SN_TRANS_SPEC_INST_REL, SN_UPPER_LEVEL, SPC_COMM_CRIT, SPC_CRITERIA, SPC_RESULT_ID, SPC_WECO_RESULT
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125l';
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
		--SN_TRANS_SPEC_INST_REL
		BEGIN
			execute immediate 'CREATE INDEX SNTRANSSPECINSTREL002 ON SN_TRANS_SPEC_INST_REL (BUSINESS_UNIT, SNSN)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SN_UPPER_LEVEL
		BEGIN
			execute immediate 'CREATE INDEX SNUPPERLEVEL004 ON SN_UPPER_LEVEL (BUSINESS_UNIT, R_STATUS, UL_PART_NUMBER, UL_SERIAL_NUMBER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SNUPPERLEVEL005 ON SN_UPPER_LEVEL (BUSINESS_UNIT, UL_SERIAL_NUMBER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SPC_COMM_CRIT
		BEGIN
			execute immediate 'CREATE INDEX SPC_COMM_CRIT003 ON SPC_COMM_CRIT (BUSINESS_UNIT, CRIT_SN)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SPC_CRITERIA
		BEGIN
			execute immediate 'CREATE INDEX SPC_CRITERIA005 ON SPC_CRITERIA (BUSINESS_UNIT, CRIT_SN)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SPC_RESULT_ID
		BEGIN
			execute immediate 'CREATE INDEX SPC_RESULT_ID002 ON SPC_RESULT_ID (BUSINESS_UNIT, CRIT_SN)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SPC_WECO_RESULT
		BEGIN
			execute immediate 'CREATE INDEX SPC_WECO_RESULT002 ON SPC_WECO_RESULT (BUSINESS_UNIT, CRIT_SN, RESULT_ID, SESSION_SN)';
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