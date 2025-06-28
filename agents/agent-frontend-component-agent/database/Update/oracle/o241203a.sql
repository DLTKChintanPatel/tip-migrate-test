/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2024
	mods by: Enosis
	date: 12/03/2024
	versions: 10.19
	issue: 2279505
	desc: Update the field 'Date Next PM Due' to map to PM_DUE_DATE in the GT Master and GT Process, and remove the PM Due Date field from the GT Process.
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);

BEGIN
	filename := 'o241203a';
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
				EXECUTE IMMEDIATE 'UPDATE Q_FIELD SET DB_FIELD=''GT_PREVENT_MAINTENANCE.PM_DUE_DATE'' WHERE ID=883';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
			END;

            BEGIN
				EXECUTE IMMEDIATE 'UPDATE Q_FIELD SET DB_FIELD=''GT_PREVENT_MAINTENANCE.PM_DUE_DATE'' WHERE ID=1259';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
			END;

            BEGIN
                Delete From Q_FIELD Where ID = 1000;
                Delete From Q_TYPE_QUICKFIELD Where Q_FIELD_ID = 1000;
                Delete From Q_TYPE_FIELDS Where Q_FIELD_ID = 1000;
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