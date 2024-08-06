/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/06/2024
   versions: 10.19
      issue: 2010853
       desc: add PART_TYPE column in G_ITEM_MASTER
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
	filename := 'o240806a';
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

			-- add column in G_ITEM_MASTER
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE G_ITEM_MASTER ADD PART_TYPE VARCHAR2(20)';
            EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_exists THEN NULL;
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