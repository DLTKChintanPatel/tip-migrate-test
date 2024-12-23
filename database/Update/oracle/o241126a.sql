/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2024
	mods by: Enosis
	date: 11/26/2024
	versions: 10.19
	issue: 2252973
	desc: Modify CLASS_CODE, CLIFS_CODE, END_CATEGORY column length in NC_CUST_INTERFACE_POPUP2 to be 10.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
	filename := 'o241126a';
	res := update_begin_step(filename, '10.19');
	
	IF res = 1 THEN
        BEGIN
            dbms_output.put_line(CONCAT('skipped ', filename));
            RETURN;
        END;
	
	ELSE
        BEGIN
			Execute Immediate 'ALTER TABLE NC_CUST_INTERFACE_POPUP2 MODIFY CLASS_CODE varchar2(10 char)';
			EXCEPTION
				WHEN column_not_exists THEN
				NULL;
		END;

		BEGIN
			Execute Immediate 'ALTER TABLE NC_CUST_INTERFACE_POPUP2 MODIFY CLIFS_CODE varchar2(10 char)';
			EXCEPTION
				WHEN column_not_exists THEN
				NULL;
		END;

		BEGIN
			Execute Immediate 'ALTER TABLE NC_CUST_INTERFACE_POPUP2 MODIFY END_CATEGORY varchar2(10 char)';
			EXCEPTION
				WHEN column_not_exists THEN
				NULL;
		END;
		
		-- ----------------------------------------------------------------------
	    -- This EXECUTE MUST be here to prevent this batch from running again
	    -- ----------------------------------------------------------------------
	    update_end_step(filename);
        commit;
	
	END IF;
END;

/
EXIT;