/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 07/18/2024
   versions: 10.19
      issue: 2179254
       desc: add new column CREATE_OUTBOUND_HOST_ROUTING_RECORDS in G_BUSINESS_UNIT table as not nullable, with default 'F'
       		 add new column ALLOW_MANAGE_HOST_ROUTING in MD_PWADMIN table as not nullable, with default 'F'
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);

BEGIN
	filename := 'o240718a';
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
			-- add new column CREATE_OUTBOUND_HOST_ROUTING_RECORDS in G_BUSINESS_UNIT table as not nullable, with default 'F'
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT ADD CREATE_OUTBOUND_HOST_ROUTING_RECORDS VARCHAR2(1) DEFAULT ''F'' NOT NULL';
            EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_exists THEN NULL;
			END;
		
			-- add new column ALLOW_MANAGE_HOST_ROUTING in MD_PWADMIN table as not nullable, with default 'F'
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE MD_PWADMIN ADD ALLOW_MANAGE_HOST_ROUTING VARCHAR2(1) DEFAULT ''F'' NOT NULL';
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