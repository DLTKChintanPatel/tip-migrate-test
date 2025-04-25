/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/05/2024
   versions: 10.19
      issue: 2157998
       desc: Create table NC_DIS_POPUP if not exists
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	trigger_does_not_exist EXCEPTION;
  	PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
	editionable_error EXCEPTION;
  	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
	
BEGIN
	filename := 'o240905a';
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
			EXECUTE IMMEDIATE 'CREATE TABLE NC_DIS_POPUP (
				NC_DIS_POPUP_PK NUMBER(10, 0) NOT NULL,
				NCSN NUMBER(10, 0) NOT NULL,
				NC_LETTER VARCHAR2(2) NOT NULL,
				LINE_NUMBER NUMBER(10, 0) NOT NULL,
				SKETCH_REQ VARCHAR2(1) NOT NULL,
				DES_CHG_REQ VARCHAR2(1) NOT NULL,
				MAJOR_MINOR VARCHAR2(7),
				C_O_Q VARCHAR2(10),
				W_O_REQ VARCHAR2(1) NOT NULL,
				W_O_NUMBER VARCHAR2(20),
				SPEC_NUMBER VARCHAR2(16),
				PARA_NUMBER VARCHAR2(11),
				PARTS_BY_MRB VARCHAR2(22),
				T_DATE DATE,
				TOOL_ORDER_REQ VARCHAR2(1) NOT NULL,
				R_STATUS VARCHAR2(1) NOT NULL,
				CODE VARCHAR2(2),
				HOURS NUMBER(10, 2),
				COST NUMBER(15, 4),
				MTSN NUMBER(10, 0),
				ATTACHMENT_PATH VARCHAR2(255),
				WHO_MODIFIED VARCHAR2(8),
				DATE_MODIFIED DATE,
				NC_LETTER_ORD NUMBER(10, 0),
				ENG_ORDER VARCHAR2(15),
				R_FACTOR VARCHAR2(3),
				BUSINESS_UNIT VARCHAR2(3) NOT NULL,
				CONSTRAINT NC_DIS_POPUP_PK PRIMARY KEY (NC_DIS_POPUP_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NC_DIS_POPUP001 
				ON NC_DIS_POPUP (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		 BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_DIS_POPUP_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

		BEGIN
		  EXECUTE IMMEDIATE
			'DROP TRIGGER NC_DIS_POPUP_TRG';
		  EXCEPTION 
			WHEN trigger_does_not_exist THEN
				NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER NC_DIS_POPUP_TRG 
				BEFORE INSERT ON NC_DIS_POPUP 
				FOR EACH ROW 
				WHEN ((NEW.NC_DIS_POPUP_PK IS NULL) OR (NEW.NC_DIS_POPUP_PK < 1)) 
				BEGIN 
					:NEW.NC_DIS_POPUP_PK := NC_DIS_POPUP_SEQ.NEXTVAL; 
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