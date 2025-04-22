/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/06/2024
   versions: 10.18.6
      issue: 2218607
       desc: New Table GT_CONSUMABLES
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	editionable_error EXCEPTION;
  	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
	trigger_does_not_exist EXCEPTION;
	PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
	
BEGIN
	filename := 'o240806b';
	res := update_begin_step(filename, '10.18.6');
	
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
			EXECUTE IMMEDIATE 'CREATE TABLE GT_CONSUMABLES (
                GT_CONSUMABLES_PK NUMBER(10,0) NOT NULL,
                ITEM_NUMBER VARCHAR2(20) NOT NULL,
                ITEM_DESC VARCHAR2(40),
                CATEGORY VARCHAR2(5),
                MANUFACTURER VARCHAR2(25),
                R_STATUS VARCHAR2(1) NOT NULL,
                COMMENTS_MTSN NUMBER(10,0),
                BUSINESS_UNIT VARCHAR2(3) NOT NULL,
                DATE_MODIFIED DATE,
                WHO_MODIFIED VARCHAR2(8),
                ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
                COST NUMBER(15,4),
                CONSTRAINT GT_CONSUMABLES_PK PRIMARY KEY (GT_CONSUMABLES_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX GT_CONSUMABLES001 ON GT_CONSUMABLES (ITEM_NUMBER, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		 BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE GT_CONSUMABLES_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'DROP TRIGGER GT_CONSUMABLES_TRG';
			EXCEPTION 
				WHEN trigger_does_not_exist THEN NULL;
		END;
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER GT_CONSUMABLES_TRG 
				BEFORE INSERT ON GT_CONSUMABLES 
				FOR EACH ROW 
				WHEN ((NEW.GT_CONSUMABLES_PK IS NULL) OR (NEW.GT_CONSUMABLES_PK < 1)) 
				BEGIN 
					:NEW.GT_CONSUMABLES_PK := GT_CONSUMABLES_SEQ.NEXTVAL; 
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