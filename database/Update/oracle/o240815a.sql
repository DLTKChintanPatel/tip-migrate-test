/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 8/15/2024
   versions: 10.19
      issue: 2203547
       desc: Increase length of CANUMBER and WC_CODE columns of NC_CA_POPUP table 
       or create table NC_CA_POPUP if not exists
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	table_not_exists EXCEPTION;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	editionable_error EXCEPTION;
  	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
	trigger_does_not_exist EXCEPTION;
	PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
	
BEGIN
	filename := 'o240815a';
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

		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE NC_CA_POPUP MODIFY CANUMBER VARCHAR2(19)';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
					NULL;
		END;

		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE NC_CA_POPUP MODIFY WC_CODE VARCHAR2(30)';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
					NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE TABLE NC_CA_POPUP (
				NC_CA_POPUP_PK NUMERIC(10, 0)  NOT NULL,
				NC_LETTER VARCHAR2(2) NOT NULL,
				NC_LETTER_ORD NUMERIC(10, 0),
				BUSINESS_UNIT VARCHAR2(3) NOT NULL,
				NCSN NUMERIC(10, 0) NOT NULL,
				CA_REQ VARCHAR2(1) NOT NULL,
				CA_STATUS VARCHAR2(3),
				CANUMBER VARCHAR2(19),
				EFFECTIVITY VARCHAR2(12),
				MFG_PURCH VARCHAR2(8),
				MFG_PURCH_DATE DATE,
				QA_SUPVR VARCHAR2(8),
				QA_SUPVR_DATE DATE,
				RESP_DEPT VARCHAR2(10),
				RESP_FOR_IMPL VARCHAR2(30),
				WC_CODE VARCHAR2(30),
				R_STATUS VARCHAR2(1) NOT NULL,
				CONSTRAINT NC_CA_POPUP_PK PRIMARY KEY (NC_CA_POPUP_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE  INDEX NC_CA_POPUP001 
				ON NC_CA_POPUP (NCSN, NC_LETTER, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		 BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_CA_POPUP_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'DROP TRIGGER NC_CA_POPUP_TRG';
			EXCEPTION 
				WHEN trigger_does_not_exist THEN NULL;
		END;
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER NC_CA_POPUP_TRG 
				BEFORE INSERT ON NC_CA_POPUP 
				FOR EACH ROW 
				WHEN ((NEW.NC_CA_POPUP_PK IS NULL) OR (NEW.NC_CA_POPUP_PK < 1)) 
				BEGIN 
					:NEW.NC_CA_POPUP_PK := NC_CA_POPUP_SEQ.NEXTVAL; 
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