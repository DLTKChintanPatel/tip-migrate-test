/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 9/18/2024
   versions: 10.19
      issue: 2222448
       desc: Create table NC_GENERIC_POP1, NC_GENERIC_POP5, NC_GENERIC_POP6, CA_GENERIC_POP1, CA_GENERIC_POP2 if not exists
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
	filename := 'o240918b';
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
		
        -----------------NC_GENERIC_POP1--------------------
		BEGIN
			EXECUTE IMMEDIATE 'CREATE TABLE NC_GENERIC_POP1 (
				NCSN NUMBER(10,0), 
                NC_LETTER VARCHAR2(2), 
                NC_LINE NUMBER(10,0), 
                PROCEDURE_TEST VARCHAR2(15), 
                PARAGRAPH VARCHAR2(10), 
                ENVIRONMENT_CODE VARCHAR2(2), 
                ETM VARCHAR2(7), 
                REF_DES VARCHAR2(10), 
                DAR_NBR VARCHAR2(7), 
                TECH_ID_TEST VARCHAR2(8), 
                PROCEDURE_FAIL VARCHAR2(15), 
                SYMPTOM_CODE VARCHAR2(2), 
                SYSTEM_CORRECTED VARCHAR2(1), 
                COAT_REQUIRED VARCHAR2(1), 
                NEXT_TFR VARCHAR2(10), 
                TECH_ID_FAILURE VARCHAR2(8), 
                OPER_ID_FAILURE VARCHAR2(8), 
                OPER_DATE_FAILURE DATE, 
                QUAL_ID_FAILURE VARCHAR2(8), 
                QUAL_DATE_FAILURE DATE, 
                MANUFACTURE_CODE VARCHAR2(10), 
                DATE_CODE_OUT VARCHAR2(8), 
                DATE_CODE_IN VARCHAR2(8), 
                SERIAL_NO_OUT VARCHAR2(40), 
                SERIAL_NO_IN VARCHAR2(40), 
                OPER_ID_REMOVE VARCHAR2(8), 
                OPER_DATE_REMOVE DATE, 
                QUAL_ID_REMOVE VARCHAR2(8), 
                QUAL_DATE_REMOVE DATE, 
                TEST_TECH_DATE DATE, 
                NC_LETTER_ORD NUMBER(10,0), 
                CHAR_OPER VARCHAR2(15), 
                REF_LOC VARCHAR2(15), 
                REWORK_HRS NUMBER(8,2), 
                BUSINESS_UNIT VARCHAR2(3) NOT NULL, 
                OPER_ID_3 VARCHAR2(8), 
                HOURS_1 NUMBER(8,2), 
                HOURS_2 NUMBER(8,2), 
                HOURS_3 NUMBER(8,2), 
                NC_GENERIC_POP1_PK NUMBER(10,0) NOT NULL, 
                CONSTRAINT NC_GENERIC_POP1_PK PRIMARY KEY (NC_GENERIC_POP1_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE ' CREATE INDEX NCGENERICPOP1001 ON 
                NC_GENERIC_POP1 (NCSN, NC_LETTER, NC_LINE, BUSINESS_UNIT) ';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_GENERIC_POP1_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
        BEGIN
            EXECUTE IMMEDIATE 'DROP TRIGGER NC_GENERIC_POP1_TRG';
            EXCEPTION WHEN trigger_does_not_exist THEN NULL;
        END;
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER NC_GENERIC_POP1_TRG 
                BEFORE INSERT ON NC_GENERIC_POP1
                FOR EACH ROW
                WHEN ((NEW.NC_GENERIC_POP1_PK IS NULL) OR (NEW.NC_GENERIC_POP1_PK < 1)) BEGIN
                    :NEW.NC_GENERIC_POP1_PK := NC_GENERIC_POP1_SEQ.NEXTVAL;
                END;';
			EXCEPTION
				WHEN editionable_error THEN NULL;
                WHEN object_exists THEN NULL;
		END;

        -----------------NC_GENERIC_POP5--------------------
		BEGIN
			EXECUTE IMMEDIATE 'CREATE TABLE NC_GENERIC_POP5 (
				NCSN NUMBER(10,0) NOT NULL, 
                NC_LETTER VARCHAR2(2) NOT NULL, 
                LINE_NUMBER NUMBER(10,0) NOT NULL, 
                TEST_TYPE VARCHAR2(1), 
                ACTIVITY VARCHAR2(1), 
                REFERENCE_DESIG VARCHAR2(8), 
                TEMPERATURE VARCHAR2(1), 
                MFG_PART_NUMBER VARCHAR2(16), 
                MFG_NAME VARCHAR2(20), 
                DATE_CODE VARCHAR2(6), 
                FAULT_CORRECTED VARCHAR2(1), 
                QTY_REQUIRED NUMBER(10,0), 
                MTL_REQ_FLAG VARCHAR2(1), 
                MTL_ISSUE_IND VARCHAR2(1), 
                NC_LETTER_ORD NUMBER(10,0), 
                BUSINESS_UNIT VARCHAR2(3) NOT NULL, 
                NC_GENERIC_POP5_PK NUMBER(10,0) NOT NULL, 
                CONSTRAINT NC_GENERIC_POP5_PK PRIMARY KEY (NC_GENERIC_POP5_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NCGENERICPOP5001 ON 
                NC_GENERIC_POP5 (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_GENERIC_POP5_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
        BEGIN
            EXECUTE IMMEDIATE 'DROP TRIGGER NC_GENERIC_POP5_TRG';
            EXCEPTION WHEN trigger_does_not_exist THEN NULL;
        END;
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER NC_GENERIC_POP5_TRG 
                BEFORE INSERT ON NC_GENERIC_POP5
                FOR EACH ROW
                WHEN ((NEW.NC_GENERIC_POP5_PK IS NULL) OR (NEW.NC_GENERIC_POP5_PK < 1)) BEGIN
                    :NEW.NC_GENERIC_POP5_PK := NC_GENERIC_POP5_SEQ.NEXTVAL;
                END;';
			EXCEPTION
				WHEN editionable_error THEN NULL;
                WHEN object_exists THEN NULL;
		END;

         -----------------NC_GENERIC_POP6--------------------
		BEGIN
			EXECUTE IMMEDIATE 'CREATE TABLE NC_GENERIC_POP6 (
				NCSN NUMBER(10,0) NOT NULL, 
                NC_LETTER VARCHAR2(2) NOT NULL, 
                LINE_NUMBER NUMBER(10,0) NOT NULL, 
                DISCOVERY_OP VARCHAR2(10), 
                DATE_DISCOVERED DATE, 
                DEPARTMENT_RESP VARCHAR2(10), 
                PART_NUMBER VARCHAR2(50), 
                DRAWING_NUMBER VARCHAR2(30), 
                DRAWING_REV VARCHAR2(10), 
                DRAWING_SHEET VARCHAR2(4), 
                DRAWING_ZONE VARCHAR2(4), 
                CHARASTIC_MTSN NUMBER(10,0), 
                EXTENT_MTSN NUMBER(10,0), 
                NC_LETTER_ORD NUMBER(10,0), 
                DRAW_ATTACH1 VARCHAR2(15), 
                DRAW_ATTACH2 VARCHAR2(15), 
                DRAW_ATTACH3 VARCHAR2(15), 
                DRAW_ATTACH4 VARCHAR2(15), 
                BUSINESS_UNIT VARCHAR2(3) NOT NULL, 
                LOCATION_RESP VARCHAR2(60), 
                WORK_CENTER_RESP VARCHAR2(30), 
                NC_GENERIC_POP6_PK NUMBER(10,0) NOT NULL, 
                CONSTRAINT NC_GENERIC_POP6_PK PRIMARY KEY (NC_GENERIC_POP6_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NCGENERICPOP6001 ON NC_GENERIC_POP6 (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_GENERIC_POP6_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
        BEGIN
            EXECUTE IMMEDIATE 'DROP TRIGGER NC_GENERIC_POP6_TRG';
            EXCEPTION WHEN trigger_does_not_exist THEN NULL;
        END;
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER NC_GENERIC_POP6_TRG 
            BEFORE INSERT ON NC_GENERIC_POP6
            FOR EACH ROW
            WHEN ((NEW.NC_GENERIC_POP6_PK IS NULL) OR (NEW.NC_GENERIC_POP6_PK < 1)) BEGIN
                :NEW.NC_GENERIC_POP6_PK := NC_GENERIC_POP6_SEQ.NEXTVAL;
            END;';
			EXCEPTION
				WHEN editionable_error THEN NULL;
                WHEN object_exists THEN NULL;
		END;

        -----------------CA_GENERIC_POP1--------------------
		BEGIN
			EXECUTE IMMEDIATE 'CREATE TABLE CA_GENERIC_POP1 (
				CASN NUMBER(10,0) NOT NULL, 
                CA_LETTER VARCHAR2(2) NOT NULL, 
                DISCOVERY_OP VARCHAR2(10), 
                DATE_DISCOVERED DATE, 
                DEPARTMENT_RESP VARCHAR2(10), 
                PART_NUMBER VARCHAR2(50), 
                DRAWING_NUMBER VARCHAR2(30), 
                DRAWING_REV VARCHAR2(10), 
                DRAWING_SHEET VARCHAR2(4), 
                DRAWING_ZONE VARCHAR2(4), 
                CHARASTIC_MTSN NUMBER(10,0), 
                EXTENT_MTSN NUMBER(10,0), 
                DRAW_ATTACH1 VARCHAR2(15), 
                DRAW_ATTACH2 VARCHAR2(15), 
                DRAW_ATTACH3 VARCHAR2(15), 
                DRAW_ATTACH4 VARCHAR2(15), 
                BUSINESS_UNIT VARCHAR2(3) NOT NULL, 
                CA_LETTER_ORD NUMBER(10,0), 
                LOCATION_RESP VARCHAR2(60), 
                WORK_CENTER_RESP VARCHAR2(30), 
                CA_GENERIC_POP1_PK NUMBER(10,0) NOT NULL, 
                CONSTRAINT CA_GENERIC_POP1_PK PRIMARY KEY (CA_GENERIC_POP1_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX CAGENERICPOP1001 ON CA_GENERIC_POP1 (CASN, CA_LETTER, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE CA_GENERIC_POP1_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
        BEGIN
            EXECUTE IMMEDIATE 'DROP TRIGGER CA_GENERIC_POP1_TRG';
            EXCEPTION WHEN trigger_does_not_exist THEN NULL;
        END;
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER CA_GENERIC_POP1_TRG 
            BEFORE INSERT ON CA_GENERIC_POP1
            FOR EACH ROW
            WHEN ((NEW.CA_GENERIC_POP1_PK IS NULL) OR (NEW.CA_GENERIC_POP1_PK < 1)) BEGIN
                :NEW.CA_GENERIC_POP1_PK := CA_GENERIC_POP1_SEQ.NEXTVAL;
            END;';
			EXCEPTION
				WHEN editionable_error THEN NULL;
                WHEN object_exists THEN NULL;
		END;

        -----------------CA_GENERIC_POP2--------------------
		BEGIN
			EXECUTE IMMEDIATE 'CREATE TABLE CA_GENERIC_POP2 (
				CASN NUMBER(10,0) NOT NULL, 
                CA_LETTER VARCHAR2(2) NOT NULL, 
                REF_DOC_NBR VARCHAR2(20), 
                DATE_FOUND DATE, 
                DATE_RESP_CMPLT DATE, 
                DATE_FLWUP_CMPLT DATE, 
                POINT_OF_CONTACT VARCHAR2(20), 
                FLWUP_AUDITOR VARCHAR2(20), 
                CUST_CONTACT VARCHAR2(20), 
                CHNG_DOC_NBR VARCHAR2(20), 
                CHRG_NBR VARCHAR2(20), 
                DATE_REQ_RELEASE DATE, 
                DATE_MFG_RELEASE DATE, 
                START_EFFECTIVITY VARCHAR2(20), 
                DATE_ENG_APPROVAL DATE, 
                DATE_CUST_SUBMIT DATE, 
                DATE_CUST_DISP DATE, 
                DATE_DRAFT_SUBMIT DATE, 
                DATE_ADV_RELEASE DATE, 
                DATE_ATTACHMENT DATE, 
                REF_DOC_1 VARCHAR2(20), 
                CHNG_DOC_STATUS VARCHAR2(5), 
                NEW_REVISION VARCHAR2(5), 
                AFFECTS_ILS VARCHAR2(1), 
                DATE_CHNG_DOC_CMPLT DATE, 
                REF_DOC_2 VARCHAR2(20), 
                BUSINESS_UNIT VARCHAR2(3) NOT NULL, 
                CHANGE_DOC_START_DATE DATE, 
                PLANNED_DATE_ENG_APPROVAL DATE, 
                CA_LETTER_ORD NUMBER(10,0), 
                CA_GENERIC_POP2_PK NUMBER(10,0) NOT NULL, 
                CONSTRAINT CA_GENERIC_POP2_PK PRIMARY KEY (CA_GENERIC_POP2_PK)
			)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX CAGENERICPOP2001 ON CA_GENERIC_POP2 (CASN, CA_LETTER, BUSINESS_UNIT) ';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE CA_GENERIC_POP2_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
        BEGIN
            EXECUTE IMMEDIATE 'DROP TRIGGER CA_GENERIC_POP2_TRG';
            EXCEPTION WHEN trigger_does_not_exist THEN NULL;
        END;
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "CA_GENERIC_POP2_TRG" 
            BEFORE INSERT ON CA_GENERIC_POP2
            FOR EACH ROW
            WHEN ((NEW.CA_GENERIC_POP2_PK IS NULL) OR (NEW.CA_GENERIC_POP2_PK < 1)) BEGIN
                :NEW.CA_GENERIC_POP2_PK := CA_GENERIC_POP2_SEQ.NEXTVAL;
            END;';
			EXCEPTION
				WHEN editionable_error THEN NULL;
                WHEN object_exists THEN NULL;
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