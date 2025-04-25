/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 04/24/2025
   versions: 10.19
   issue: 2314783
   desc: Increase the size of CERTIFICATE_NUM table of the GT_MASTER, GT_MASTER_HIST, STG_GAGE_MASTER, GT_PREVENT_MAINTENANCE, 
         GT_PREVENT_MAINTENANCE_HIST, GT_CAL_RECORD, STG_GT_CAL_RECORD tables.
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
	filename := 'o250424a';
	res := update_begin_step(filename, '10.19.1');
	IF res = 1 then
	BEGIN
		DBMS_OUTPUT.PUT_LINE(concat('skipped ', filename));
		RETURN;
	END;
	ELSE
	BEGIN
		DBMS_OUTPUT.PUT_LINE(concat('EXECUTE ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY CERTIFICATE_NUM VARCHAR2(60)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_MASTER_HIST MODIFY CERTIFICATE_NUM VARCHAR2(60)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE STG_GAGE_MASTER MODIFY CERTIFICATE_NUM VARCHAR2(60)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_PREVENT_MAINTENANCE MODIFY CERTIFICATE_NUM VARCHAR2(60)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_PREVENT_MAINTENANCE_HIST MODIFY CERTIFICATE_NUM VARCHAR2(60)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE STG_GT_CAL_RECORD MODIFY CERTIFICATE_NUM VARCHAR2(60)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE GT_CAL_RECORD MODIFY CERTIFICATE_NUM VARCHAR2(60)';
		EXCEPTION
			WHEN column_not_exists THEN
				NULL;
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		commit;
	  
    END;
  END IF;	 
END;
/

Exit;