/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/06/2024
   versions: 10.18.6
      issue: 2218607
       desc: Create table GT_CONSUMABLE_USE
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
	filename := 'o240806c';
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
			EXECUTE IMMEDIATE 'CREATE TABLE GT_CONSUMABLE_USE (
                GT_CONSUMABLE_USE_PK NUMBER(10,0) NOT NULL,
				ITEM_NUMBER VARCHAR2(20),
                STOCK_ROOM VARCHAR2(2),
                GTYPE VARCHAR2(4),
                OUT_EMPLOYEE VARCHAR2(8),
                OUT_QTY NUMBER(10,0),
                OUT_DATE DATE,
                IN_EMPLOYEE VARCHAR2(8),
                IN_QTY NUMBER(10,0),
                IN_DATE DATE,
                CONSUME_MTSN NUMBER(10,0),
                WORK_ORDER VARCHAR2(50),
                LOCATION VARCHAR2(60),
                PROJECT VARCHAR2(50),
                CONSUMABLE_STATUS VARCHAR2(1),
                CONS_USE_SN NUMBER(10,0) NOT NULL,
                UNIT_OF_MEASURE VARCHAR2(4),
                ISSUED_TO_LOCATION VARCHAR2(20),
                BUSINESS_UNIT VARCHAR2(3) NOT NULL,
                CONTRACT VARCHAR2(130),
				CONSTRAINT GT_CONSUMABLE_USE_PK PRIMARY KEY (GT_CONSUMABLE_USE_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX GT_CONSUMABLE_USE1 ON GT_CONSUMABLE_USE (CONS_USE_SN, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE INDEX GT_CONSUMABLE_USE2 ON GT_CONSUMABLE_USE (ITEM_NUMBER, STOCK_ROOM, GTYPE)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE INDEX GT_CONSUMABLE_USE003 ON GT_CONSUMABLE_USE (STOCK_ROOM, GTYPE, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        
		
		 BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE GT_CONSUMABLE_USE_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'DROP TRIGGER GT_CONSUMABLE_USE_TRG';
			EXCEPTION 
				WHEN trigger_does_not_exist THEN NULL;
		END;
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER GT_CONSUMABLE_USE_TRG
				BEFORE INSERT ON GT_CONSUMABLE_USE 
				FOR EACH ROW 
				WHEN ((NEW.GT_CONSUMABLE_USE_PK IS NULL) OR (NEW.GT_CONSUMABLE_USE_PK < 1)) 
				BEGIN 
					:NEW.GT_CONSUMABLE_USE_PK := GT_CONSUMABLE_USE_SEQ.NEXTVAL; 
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