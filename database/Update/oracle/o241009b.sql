/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 10/09/2024
   versions: 10.19
      issue: 1991478
       desc: Add new columns (CALIBRATION_SUPPLIER, SUPPRESS_ESCALATION_EMAIL) to tables (G_VENDOR, G_VENDOR_HIST)
       		 Update Query Paramter Language
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);

BEGIN
	filename := 'o241009b';
	res := update_begin_step(filename, '10.19');
	IF res = 1 then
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
            	EXECUTE IMMEDIATE 'ALTER TABLE G_VENDOR ADD CALIBRATION_SUPPLIER VARCHAR2(1) DEFAULT ''F'' NOT NULL';
            	EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_exists THEN NULL;
			END;
		
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE G_VENDOR ADD SUPPRESS_ESCALATION_EMAIL VARCHAR2(1) DEFAULT ''F'' NOT NULL';
            	EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_exists THEN NULL;
			END;
		
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE G_VENDOR_HIST ADD CALIBRATION_SUPPLIER VARCHAR2(1) DEFAULT ''F'' NOT NULL';
            	EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_exists THEN NULL;
			END;
		
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE G_VENDOR_HIST ADD SUPPRESS_ESCALATION_EMAIL VARCHAR2(1) DEFAULT ''F'' NOT NULL';
            	EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_exists THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'UPDATE Q_FIELD SET DISPLAY_KEY=''ASSET_MANUFACTURER'' WHERE ID=322';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
			END;
			
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			update_end_step(filename);
			commit;
		END;
	END If;
END;
/

Exit;