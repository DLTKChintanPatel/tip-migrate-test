/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: TIP Engineering - Nikita P
       date: 10/09/2024
   versions: 10.19
      issue: 2170752
       desc: Delete REQ_DM_NUMBER column from CM_TYPE and CM_TYPE_HIST
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
	filename := 'o241009a';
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
				Execute Immediate 'ALTER TABLE CM_TYPE DROP COLUMN REQ_DM_NUMBER';
			 EXCEPTION
				WHEN column_not_exists THEN
				NULL;
			END;
			
			BEGIN
				Execute Immediate 'ALTER TABLE CM_TYPE_HIST DROP COLUMN REQ_DM_NUMBER';
			 EXCEPTION
				WHEN column_not_exists THEN
				NULL;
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