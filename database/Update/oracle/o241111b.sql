/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 11/11/2024
    versions: 10.19
    issue: 2197481
    desc: Trim firstName and lastName of loginId.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	
BEGIN
	filename := 'o241111b';
	res := update_begin_step(filename, '10.19');
	
	IF res = 1 THEN
        BEGIN
            dbms_output.put_line(CONCAT('skipped ', filename));
            RETURN;
        END;
	
	ELSE
        BEGIN
            dbms_output.put_line(CONCAT('execute ', filename));
            -- ----------------------------------------------------------------------
            --			Put all SQL statements here
            -- ----------------------------------------------------------------------
           UPDATE AC_IDS SET FIRSTNAME = TRIM(FIRSTNAME);
		   UPDATE AC_IDS SET LASTNAME = TRIM(LASTNAME);
           UPDATE AC_IDS_AUDIT SET FIRSTNAME = TRIM(FIRSTNAME);
		   UPDATE AC_IDS_AUDIT SET LASTNAME = TRIM(LASTNAME);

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