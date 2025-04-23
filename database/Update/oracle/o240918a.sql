/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 9/18/2024
    versions: 10.19
    issue: 2222448
    desc: create tables NC_MARINE_LOCATION_POPUP, NC_GENERIC_POP13, NC_GENERIC_POP13_HIST, NC_CONCLUSION_POPUP, NC_CONCLUSION_POPUP_HIST if not exists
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
	filename := 'o240918a';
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
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE TABLE NC_MARINE_LOCATION_POPUP (
                        NC_MARINE_LOCATION_POPUP_PK NUMERIC(10, 0) NOT NULL,
                        NC_LETTER VARCHAR2(2) NOT NULL,
                        NC_LETTER_ORD NUMERIC(10, 0),
                        BUSINESS_UNIT VARCHAR2(3) NOT NULL,
                        NCSN NUMERIC(10, 0) NOT NULL,
                        ABOVE_BELOW_DECK_LEVEL VARCHAR2(1),
                        AFT_FORWARD_FRAME VARCHAR2(1),
                        COMPARTMENT1 VARCHAR2(40),
                        COMPARTMENT2 VARCHAR2(40),
                        COMPARTMENT3 VARCHAR2(40),
                        COMPARTMENT4 VARCHAR2(40),
                        COMPARTMENT5 VARCHAR2(40),
                        COMPARTMENT6 VARCHAR2(40),
                        DATE_MODIFIED DATE,
                        DECK_DIMENSION VARCHAR2(30),
                        DECK_LEVEL VARCHAR2(20),
                        FRAME_DIMENSION VARCHAR2(30),
                        FRAME_NUMBER VARCHAR2(20),
                        LINE_NUMBER NUMERIC(10) NOT NULL,
                        LOCATION_COMMENT_MTSN NUMERIC(10),
                        LONGITUDINAL VARCHAR2(20),
                        LONGITUDINAL_DIMENSION VARCHAR2(30),
                        MODULE VARCHAR2(3),
                        PORT_CENTER_STARBOARD_FRAME VARCHAR2(1),
                        WHO_MODIFIED VARCHAR2(8),

                        CONSTRAINT NC_MARINE_LOCATION_POPUP_PK PRIMARY KEY (NC_MARINE_LOCATION_POPUP_PK)
                    )';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NC_MARINE_LOCATION_POPUP001 ON NC_MARINE_LOCATION_POPUP (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT)';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_MARINE_LOCATION_POPUP_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
				BEGIN
					EXECUTE IMMEDIATE 'DROP TRIGGER NC_MARINE_LOCATION_POPUP_TRG';
					EXCEPTION 
						WHEN trigger_does_not_exist THEN NULL;
				END;
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "NC_MARINE_LOCATION_POPUP_TRG"
                        BEFORE INSERT ON NC_MARINE_LOCATION_POPUP
                        FOR EACH ROW
                        WHEN ((NEW.NC_MARINE_LOCATION_POPUP_PK IS NULL) OR (NEW.NC_MARINE_LOCATION_POPUP_PK < 1))
                        BEGIN 
                            :NEW.NC_MARINE_LOCATION_POPUP_PK := NC_MARINE_LOCATION_POPUP_SEQ.NEXTVAL; 
                        END;';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
						WHEN editionable_error THEN NULL;
                END;
            END;


            BEGIN
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE TABLE NC_GENERIC_POP13 (
                        NCSN NUMERIC(10,0) NOT NULL,
                        NC_LETTER VARCHAR2(2) NOT NULL,
                        NC_LETTER_ORD NUMERIC(10,0),
                        ESCAPE_TYPE VARCHAR2(3),
                        RESP_FOR_DEFECT_1 VARCHAR2(8),
                        RESP_FOR_DEFECT_2 VARCHAR2(8),
                        DEPARTMENT_RESP VARCHAR2(10),
                        MACHINE_NUMBER VARCHAR2(8),
                        OPERATION_NUMBER VARCHAR2(4),
                        OPTIONAL1 VARCHAR2(20),
                        OPTIONAL2 VARCHAR2(20),
                        WORK_CENTER_RESP VARCHAR2(30),
                        EMAIL_SENT VARCHAR2(1) NOT NULL,
                        WHO_MODIFIED VARCHAR2(8),
                        DATE_MODIFIED DATE,
                        REVISION NUMERIC(10,0) NOT NULL,
                        BUSINESS_UNIT VARCHAR2(3) NOT NULL,
                        COMSEC VARCHAR2(1) NOT NULL,
                        GFE_DD250 VARCHAR2(1) NOT NULL,
                        GFE_DD1149 VARCHAR2(1) NOT NULL,
                        CUST_SCAR_NUMBER VARCHAR2(15),
                        CUST_FURNISHED_NC VARCHAR2(1) NOT NULL,
                        CUST_NC_NUMBER VARCHAR2(15),
                        SALES_ORDER VARCHAR2(30),
                        PART_NUMBER_OUT VARCHAR2(50),
                        SERIAL_NUMBER_OUT VARCHAR2(40),
                        REVISION_OUT VARCHAR2(10),
                        NC_GENERIC_POP13_PK NUMERIC(10,0) NOT NULL,
                        DATE_EMAIL_SENT DATE,

                        CONSTRAINT NC_GENERIC_POP13_PK PRIMARY KEY (NC_GENERIC_POP13_PK)
                    )';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NCGENERICPOP13001 ON NC_GENERIC_POP13 (NCSN, NC_LETTER, BUSINESS_UNIT)';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_GENERIC_POP13_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
				BEGIN
					EXECUTE IMMEDIATE 'DROP TRIGGER NC_GENERIC_POP13_TRG';
					EXCEPTION 
						WHEN trigger_does_not_exist THEN NULL;
				END;
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "NC_GENERIC_POP13_TRG"
                        BEFORE INSERT ON NC_GENERIC_POP13
                        FOR EACH ROW
                        WHEN ((NEW.NC_GENERIC_POP13_PK IS NULL) OR (NEW.NC_GENERIC_POP13_PK < 1))
                        BEGIN 
                            :NEW.NC_GENERIC_POP13_PK := NC_GENERIC_POP13_SEQ.NEXTVAL; 
                        END;';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
						WHEN editionable_error THEN NULL;
                END;
            END;


            BEGIN
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE TABLE NC_GENERIC_POP13_HIST (
                        NCSN NUMERIC(10,0) NOT NULL,
                        NC_LETTER VARCHAR2(2) NOT NULL,
                        NC_LETTER_ORD NUMERIC(10,0),
                        ESCAPE_TYPE VARCHAR2(3),
                        RESP_FOR_DEFECT_1 VARCHAR2(8),
                        RESP_FOR_DEFECT_2 VARCHAR2(8),
                        DEPARTMENT_RESP VARCHAR2(10),
                        MACHINE_NUMBER VARCHAR2(8),
                        OPERATION_NUMBER VARCHAR2(4),
                        OPTIONAL1 VARCHAR2(20),
                        OPTIONAL2 VARCHAR2(20),
                        WORK_CENTER_RESP VARCHAR2(30),
                        EMAIL_SENT VARCHAR2(1) NOT NULL,
                        WHO_MODIFIED VARCHAR2(8),
                        DATE_MODIFIED DATE,
                        REVISION NUMERIC(10,0) NOT NULL,
                        BUSINESS_UNIT VARCHAR2(3) NOT NULL,
                        COMSEC VARCHAR2(1) NOT NULL,
                        GFE_DD250 VARCHAR2(1) NOT NULL,
                        GFE_DD1149 VARCHAR2(1) NOT NULL,
                        CUST_SCAR_NUMBER VARCHAR2(15),
                        CUST_FURNISHED_NC VARCHAR2(1) NOT NULL,
                        CUST_NC_NUMBER VARCHAR2(15),
                        SALES_ORDER VARCHAR2(30),
                        PART_NUMBER_OUT VARCHAR2(50),
                        SERIAL_NUMBER_OUT VARCHAR2(40),
                        REVISION_OUT VARCHAR2(10),
                        NC_GENERIC_POP13_HIST_PK NUMERIC(10,0) NOT NULL,
                        DATE_EMAIL_SENT DATE,

                        CONSTRAINT NC_GENERIC_POP13_HIST_PK PRIMARY KEY (NC_GENERIC_POP13_HIST_PK)
                    )';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NCGENERICPOP13HIST001 ON NC_GENERIC_POP13_HIST (NCSN, NC_LETTER, REVISION, BUSINESS_UNIT)';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_GENERIC_POP13_HIST_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
				BEGIN
                    EXECUTE IMMEDIATE 'DROP TRIGGER NC_GENERIC_POP13_HIST_TRG';
                    EXCEPTION
					    WHEN trigger_does_not_exist THEN NULL;
				END;
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "NC_GENERIC_POP13_HIST_TRG"
                        BEFORE INSERT ON NC_GENERIC_POP13_HIST
                        FOR EACH ROW
                        WHEN ((NEW.NC_GENERIC_POP13_HIST_PK IS NULL) OR (NEW.NC_GENERIC_POP13_HIST_PK < 1))
                        BEGIN 
                            :NEW.NC_GENERIC_POP13_HIST_PK := NC_GENERIC_POP13_HIST_SEQ.NEXTVAL; 
                        END;';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
						WHEN editionable_error THEN NULL;
                END;
            END;


            BEGIN
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE TABLE NC_CONCLUSION_POPUP (
                        NCSN NUMERIC(10,0) NOT NULL,
                        BUSINESS_UNIT VARCHAR2(3) NOT NULL,
                        NC_LETTER VARCHAR2(2) NOT NULL,
                        LINE_NUMBER NUMERIC(10,0) NOT NULL,
                        NC_LETTER_ORD NUMERIC(10,0),
                        WHO_MODIFIED VARCHAR2(8),
                        DATE_MODIFIED DATE NULL,
                        METHOD_CODE VARCHAR2(6),
                        RESULT_CODE VARCHAR2(6),
                        CONCLUSION_CODE VARCHAR2(6),
                        REMEDIAL_ACTION_CODE VARCHAR2(6),
                        COMMENTS_MTSN NUMERIC(10,0),
                        ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
                        REVISION NUMERIC(10,0) NOT NULL,
                        NC_CONCLUSION_POPUP_PK NUMERIC(10,0) NOT NULL,

                        CONSTRAINT NC_CONCLUSION_POPUP_PK PRIMARY KEY (NC_CONCLUSION_POPUP_PK)
                    )';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NC_CONCLUSION_POPUP001 ON NC_CONCLUSION_POPUP (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT)';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_CONCLUSION_POPUP_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
				BEGIN
                    EXECUTE IMMEDIATE 'DROP TRIGGER NC_CONCLUSION_POPUP_TRG';
                    EXCEPTION
					    WHEN trigger_does_not_exist THEN NULL;
				END;
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "NC_CONCLUSION_POPUP_TRG"
                        BEFORE INSERT ON NC_CONCLUSION_POPUP
                        FOR EACH ROW
                        WHEN ((NEW.NC_CONCLUSION_POPUP_PK IS NULL) OR (NEW.NC_CONCLUSION_POPUP_PK < 1))
                        BEGIN 
                            :NEW.NC_CONCLUSION_POPUP_PK := NC_CONCLUSION_POPUP_SEQ.NEXTVAL; 
                        END;';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
						WHEN editionable_error THEN NULL;
                END;
            END;


            BEGIN
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE TABLE NC_CONCLUSION_POPUP_HIST (
                        NCSN NUMERIC(10,0) NOT NULL,
                        BUSINESS_UNIT VARCHAR2(3) NOT NULL,
                        NC_LETTER VARCHAR2(2) NOT NULL,
                        LINE_NUMBER NUMERIC(10,0) NOT NULL,
                        NC_LETTER_ORD NUMERIC(10,0),
                        WHO_MODIFIED VARCHAR2(8),
                        DATE_MODIFIED DATE NULL,
                        METHOD_CODE VARCHAR2(6),
                        RESULT_CODE VARCHAR2(6),
                        CONCLUSION_CODE VARCHAR2(6),
                        REMEDIAL_ACTION_CODE VARCHAR2(6),
                        COMMENTS_MTSN NUMERIC(10,0),
                        ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
                        REVISION NUMERIC(10,0) NOT NULL,
                        NC_CONCLUSION_POPUP_PK NUMERIC(10,0),
                        NC_CONCLUSION_POPUP_HIST_PK NUMERIC(10,0) NOT NULL,

                        CONSTRAINT NC_CONCLUSION_POPUP_HIST_PK PRIMARY KEY (NC_CONCLUSION_POPUP_HIST_PK)
                    )';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NC_CONCLUSION_POPUP_HIST001 ON NC_CONCLUSION_POPUP_HIST (NCSN, NC_LETTER, LINE_NUMBER, REVISION, BUSINESS_UNIT)';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_CONCLUSION_POPUP_HIST_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
				BEGIN
                    EXECUTE IMMEDIATE 'DROP TRIGGER NC_CONCLUSION_POPUP_HIST_TRG';
                    EXCEPTION
					    WHEN trigger_does_not_exist THEN NULL;
				END;
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "NC_CONCLUSION_POPUP_HIST_TRG"
                        BEFORE INSERT ON NC_CONCLUSION_POPUP_HIST
                        FOR EACH ROW
                        WHEN ((NEW.NC_CONCLUSION_POPUP_HIST_PK IS NULL) OR (NEW.NC_CONCLUSION_POPUP_HIST_PK < 1))
                        BEGIN 
                            :NEW.NC_CONCLUSION_POPUP_HIST_PK := NC_CONCLUSION_POPUP_HIST_SEQ.NEXTVAL; 
                        END;';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
						WHEN editionable_error THEN NULL;
                END;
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