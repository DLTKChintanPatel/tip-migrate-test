/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 12/20/2024
    versions: 18.8
    issue: 2158036
    desc: cherry pick NC Predisposition Popup 13 script changes from 10.19
*/

DECLARE 
	filename varchar(10);
    cName varchar2(255 char);
	res NUMBER;
	object_exists EXCEPTION;
    object_not_exists EXCEPTION;
    column_list_indexed EXCEPTION;
    duplicate_keys_found EXCEPTION;
    no_data_found EXCEPTION;
    primary_key_exist EXCEPTION;

	PRAGMA EXCEPTION_INIT(object_exists, -955);
    PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
    PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
    PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);
    PRAGMA EXCEPTION_INIT(no_data_found, 100);
    PRAGMA EXCEPTION_INIT(primary_key_exist, -2260);
	
BEGIN
	filename := 'o241220a';
	res := update_begin_step(filename, '10.8');
	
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
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "NC_GENERIC_POP13_TRG"
                        BEFORE INSERT ON NC_GENERIC_POP13
                        FOR EACH ROW
                        WHEN ((NEW.NC_GENERIC_POP13_PK IS NULL) OR (NEW.NC_GENERIC_POP13_PK < 1))
                        BEGIN 
                            :NEW.NC_GENERIC_POP13_PK := NC_GENERIC_POP13_SEQ.NEXTVAL; 
                        END;';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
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
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "NC_GENERIC_POP13_HIST_TRG"
                        BEFORE INSERT ON NC_GENERIC_POP13_HIST
                        FOR EACH ROW
                        WHEN ((NEW.NC_GENERIC_POP13_HIST_PK IS NULL) OR (NEW.NC_GENERIC_POP13_HIST_PK < 1))
                        BEGIN 
                            :NEW.NC_GENERIC_POP13_HIST_PK := NC_GENERIC_POP13_HIST_SEQ.NEXTVAL; 
                        END;';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
            END;

            -- NC_GENERIC_POP13
        BEGIN
        SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
        WHERE x.TABLE_NAME = 'NC_GENERIC_POP13' AND x.CONSTRAINT_TYPE = 'P';
            EXECUTE IMMEDIATE 'alter table NC_GENERIC_POP13 drop constraint "' || cName || '"';
        EXCEPTION
        WHEN no_data_found THEN
            NULL;
        END;

        
        BEGIN
        Execute Immediate 'ALTER TABLE NC_GENERIC_POP13 ADD CONSTRAINT NC_GENERIC_POP13_PK PRIMARY KEY (NC_GENERIC_POP13_PK)';
        EXCEPTION
        WHEN primary_key_exist THEN
            NULL;
        END;
        
        
        
        -- NC_GENERIC_POP13_HIST
        BEGIN
        SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
        WHERE x.TABLE_NAME = 'NC_GENERIC_POP13_HIST' AND x.CONSTRAINT_TYPE = 'P';
            EXECUTE IMMEDIATE 'alter table NC_GENERIC_POP13_HIST drop constraint "' || cName || '"';
        EXCEPTION
        WHEN no_data_found THEN
            NULL;
        END;

        
        
        BEGIN
        Execute Immediate 'ALTER TABLE NC_GENERIC_POP13_HIST ADD CONSTRAINT NC_GENERIC_POP13_HIST_PK PRIMARY KEY (NC_GENERIC_POP13_HIST_PK)';
        EXCEPTION
        WHEN primary_key_exist THEN
            NULL;
        END;



        -- (61) NC Predisposition Popup 13
      execute immediate 
      'INSERT INTO G_DLL_FORMS (DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID,
        FORM_DESC, R_STATUS, WHO_MODIFIED, DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS,
        APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, APPLIES_TO_PUR, 
        APPLIES_TO_FLW, BUSINESS_UNIT, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES)
      SELECT ''61'' AS DLL_FORM_SN, ''Q'' AS DLL_TYPE, ''ncpopup.dll'' AS DLL_NAME, 
      ''NC'' AS MODULE, '''' AS FORM_TYPE, ''41'' AS FORM_ID,
      ''NC Predisposition Popup (13)'' AS FORM_DESC, ''A'' AS R_STATUS,
      ''system'' AS WHO_MODIFIED, SYSDATE AS DATE_MODIFIED,
      ''F'' AS APPLIES_TO_IDN, ''F'' AS APPLIES_TO_DIS, ''T'' AS APPLIES_TO_WCA,
      ''T'' AS APPLIES_TO_WPD, ''T'' AS APPLIES_TO_WD, ''F'' AS APPLIES_TO_WCL,
      ''F'' AS APPLIES_TO_PUR, ''F'' AS APPLIES_TO_FLW, BU.BUSINESS_UNIT,
      ''F'' AS APPLIES_TO_EVAL, ''F'' AS APPLIES_TO_COMP,
      ''F'' AS ALLOW_NESTED_CODES
      FROM G_BUSINESS_UNIT BU 
      WHERE BU.R_STATUS = ''A''
      AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMS GD WHERE GD.DLL_FORM_SN = 61 AND GD.BUSINESS_UNIT = BU.BUSINESS_UNIT)';



            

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