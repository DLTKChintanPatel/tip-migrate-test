/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/27/2025
   versions: 10.19
      issue: 2348320
       desc: Update HOST_ORDER_NUMBER field length to 50.
*/

DECLARE 
	filename VARCHAR(10);
 	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
	filename := 'o250327c';
	res := update_begin_step(filename, '10.19');
	IF res = 1 THEN
		BEGIN
			dbms_output.put_line(concat('skipped ', filename));
		RETURN;
	END;
	ELSE
		BEGIN
			dbms_output.put_line(concat('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------
			BEGIN
				EXECUTE IMMEDIATE 'ALTER TABLE G_HOST_TRANS_DISP MODIFY HOST_ORDER_NUMBER VARCHAR2(50)';
				EXCEPTION
					WHEN column_not_exists THEN NULL;
			END;

			BEGIN
				EXECUTE IMMEDIATE 'ALTER TABLE RI_TRANSACT MODIFY HOST_ORDER_NUMBER VARCHAR2(50)';
				EXCEPTION
					WHEN column_not_exists THEN NULL;
			END;
			
			BEGIN
				EXECUTE IMMEDIATE 'ALTER TABLE RI_TRANSACT_HIST MODIFY HOST_ORDER_NUMBER VARCHAR2(50)';
				EXCEPTION
					WHEN column_not_exists THEN NULL;
			END;
			
			-- this field is used to populate HOST_ORDER_NUMBER when creating Material Allocation
			-- this field is only populated from UI
			BEGIN
				EXECUTE IMMEDIATE 'ALTER TABLE TCM_ALLOC_STAT MODIFY HOST_TRANSACTION_TYPE_ID VARCHAR2(50)';
				EXCEPTION
					WHEN column_not_exists THEN NULL;
			END;
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			update_end_step(filename);
			COMMIT;
		END;
	END IF;
END;
/
EXIT;