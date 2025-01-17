/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   Mods By: Enosis
   Date: 01/16/2025
   Versions: 10.19
   Issue: 2298071
   Desc: Insert Column COUNTRY in table STG_RECEIVER and update column length of COUNTRY column in RI_RECORD, RI_RECORD_AUDIT
*/

DECLARE 
filename varchar(10);
res NUMBER;
column_exists EXCEPTION;
PRAGMA EXCEPTION_INIT(column_exists, -1430);
column_not_exists EXCEPTION;
PRAGMA EXCEPTION_INIT(column_not_exists, -904);

BEGIN
	filename := 'o250116b';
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
				Execute Immediate
				'ALTER TABLE STG_RECEIVER add COUNTRY VARCHAR2(8 char)'; 
				EXCEPTION
					WHEN column_exists THEN
						NULL;
			END;
			
			BEGIN
				Execute Immediate
				'ALTER TABLE RI_RECORD MODIFY COUNTRY VARCHAR2(8 char)'; 
				EXCEPTION
					WHEN column_not_exists THEN
						NULL;
			END;
			
			BEGIN
				Execute Immediate
				'ALTER TABLE RI_RECORD_AUDIT MODIFY COUNTRY VARCHAR2(8 char)'; 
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