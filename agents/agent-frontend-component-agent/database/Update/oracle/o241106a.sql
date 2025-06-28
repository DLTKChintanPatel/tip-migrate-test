/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 11/06/2024
   versions: 10.19
   issue: 2173768
   desc: Add "Cusomter Name" to query builder for AM/APQ/CA/CM/FME/IP/NC/RI/RSK
*/

DECLARE
	filename VARCHAR(10);
	res NUMBER;

BEGIN
	filename := 'o241106a';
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
				EXECUTE IMMEDIATE 'INSERT INTO Q_FIELD(ID, DISPLAY_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1435, ''CUSTOMER_NAME'', ''text'', ''G_CUSTOMER.CUSTOMER_NAME'', ''F'')';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''AM'', 1435, ''AUDIT_INFO_GROUP'', 79)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''APQ'', 1435, ''APQ_INFO_GROUP'', 76)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''CA'', 1435, ''CA_INFO_GROUP'', 234)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''CM'', 1435, ''CM_INFO_GROUP'', 74)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''FME'', 1435, ''FME_INFO_GROUP'', 94)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''IP'', 1435, ''IP_GROUP'', 71)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''NC'', 1435, ''NC_INFO_GROUP'', 284)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''RI'', 1435, ''RI_INFO_GROUP'', 512)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
			END;
		
			BEGIN
				EXECUTE IMMEDIATE 'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES(''RSK'', 1435, ''RSK_INFO_GROUP'', 84)';
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN NULL;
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