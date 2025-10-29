/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/26/2023
   versions: 10.18
      issue: 2006380
       desc: Add menu item access record for "DM -> Document Management -> Where Used" tab and Create DM_WHERE_USED table.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	duplicate_keys_found EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
  	PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);
	editionable_error EXCEPTION;
 	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
	
BEGIN
	filename := 'o231126a';
	res := update_begin_step(filename, '10.18');
	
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
		
		BEGIN
			INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
			VALUES (1164, 'DM', 27, 659, 'T', 'tsWhereUsed', 'WHERE_USED');
			EXCEPTION 
				WHEN DUP_VAL_ON_INDEX THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE TABLE DM_WHERE_USED (
				DM_WHERE_USED_PK NUMBER(10,0) NOT NULL,
				DMSN NUMBER(10,0) NOT NULL,
				ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
				AT_SN NUMBER(10,0) NOT NULL,
				MODULE_CODE VARCHAR2(4 CHAR) NOT NULL,
				DATE_REVISED DATE NOT NULL,
				REVISED_BY VARCHAR2(8 CHAR) NOT NULL,
				PLAN_NUMBER VARCHAR2(50 CHAR),
				PLAN_REVISION VARCHAR2(20 CHAR),
				OPERATION_CODE VARCHAR2(15 CHAR),
				LINKED VARCHAR2(1 CHAR) NOT NULL,
				ACTIVE VARCHAR2(1 CHAR) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
				R_STATUS VARCHAR2(1 CHAR) NOT NULL,
				CONSTRAINT DM_WHERE_USED_PK PRIMARY KEY (DM_WHERE_USED_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX DM_WHERE_USED001 
				ON DM_WHERE_USED (AT_SN, MODULE_CODE, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
				WHEN duplicate_keys_found THEN
					RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. DM_WHERE_USED table has multiple records for AT_SN, MODULE_CODE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.');
        END;
	  	  

        BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE DM_WHERE_USED_SEQ';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER DM_WHERE_USED_TRG 
				BEFORE INSERT ON DM_WHERE_USED 
				FOR EACH ROW 
				WHEN ((NEW.DM_WHERE_USED_PK IS NULL) OR (NEW.DM_WHERE_USED_PK < 1)) 
				BEGIN 
					:NEW.DM_WHERE_USED_PK := DM_WHERE_USED_SEQ.NEXTVAL; 
				END;';
			EXCEPTION
				WHEN object_exists THEN NULL;
				WHEN editionable_error THEN NULL;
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