/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 07/02/2024
   versions: 10.19
      issue: 1914674
       desc: add RECEIPT_NUM column in RI_RECORD and RI_RECORD_AUDIT
       		 add RECEIPT_NUMBER field in QB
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
	filename := 'o240702a';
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

			-- add column in RI_RECORD
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE RI_RECORD ADD RECEIPT_NUM VARCHAR2(20)';
            EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_exists THEN NULL;
			END;
			-- add column in RI_RECORD_AUDIT
			BEGIN
            	EXECUTE IMMEDIATE 'ALTER TABLE RI_RECORD_AUDIT ADD RECEIPT_NUM VARCHAR2(20)';
            EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_exists THEN NULL;
			END;
			-- update query builder
			BEGIN
            	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(1433, 'RECEIPT_NUMBER', 'RI_INFO_GROUP', 'text', 'RI_RECORD.RECEIPT_NUM');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN NULL;
            END;
            BEGIN
            	INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('RI', 1433, 502, 'RI_INFO_GROUP', 'text');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN NULL;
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