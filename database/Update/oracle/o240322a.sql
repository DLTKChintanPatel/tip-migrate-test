/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 03/22/2024
   versions: 10.19.1
      issue: 2105574
       desc: Add new column (DFLT_CUSTOMER_REPORTABLE_VAL) in Table: NC_TYPE
       		 Remove DEFAULLT constraint from NCLINE_D(CUSTOMER_REPORTABLE)
       		 Remove DEFAULLT constraint from NCLINE_D_HIST(CUSTOMER_REPORTABLE)
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o240322a';
	res := update_begin_step(filename, '10.19.1');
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
            	EXECUTE IMMEDIATE 'ALTER TABLE NC_TYPE ADD DFLT_CUSTOMER_REPORTABLE_VAL VARCHAR2(1) DEFAULT ''T'' NOT NULL';
            	-- making this column not null since CUSTOMER_REPORTABLE in NCLINE_D is now dependant on it
            	EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_exists THEN NULL;
			END;
		
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE NCLINE_D MODIFY CUSTOMER_REPORTABLE DEFAULT NULL';
            	EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
			END;
		
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE NCLINE_D_HIST MODIFY CUSTOMER_REPORTABLE DEFAULT NULL';
            	EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
			END;
			
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
--			update_end_step(filename);
--			commit;
		END;
	END If;
END;
--/

--Exit;