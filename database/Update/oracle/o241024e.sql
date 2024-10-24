/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by:	Enosis
    date:		10/24/2024
    versions:	10.19
    issue:		2222448
    desc:		create NC_DETAIL_POP12 table if not exists
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	
BEGIN
	filename := 'o241024e';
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
                    EXECUTE IMMEDIATE 'CREATE TABLE NC_DETAIL_POP12 (
						POPUP_ID12 NUMERIC(10,0) NOT NULL,
						NCSN NUMERIC(10,0) NOT NULL,
						NC_LETTER VARCHAR2(2) NOT NULL,
						LINE_NUMBER NUMERIC(10,0) NOT NULL,
						BUSINESS_UNIT VARCHAR2(3) NOT NULL,
						REF_DESIG VARCHAR2(8),
						PART_NUMBER VARCHAR2(50),
						LOT_DATE_SN VARCHAR2(40),
						MANUFACTURER VARCHAR2(25),
						MFR_PART_NUMBER VARCHAR2(50),
						QUANTITY NUMERIC(14,4),
						FAULT_CORRECTED VARCHAR2(1),
						COMMENTS VARCHAR2(255),
						DATE_CODE VARCHAR2(20),
						PARTS_LIST_FIND_NUMBER VARCHAR2(50),
						NC_DETAIL_POP12_PK NUMERIC(10,0) NOT NULL,
						CONSTRAINT NC_DETAIL_POP12_PK PRIMARY KEY (NC_DETAIL_POP12_PK)
                    )';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NCDETAILPOP12001 ON NC_DETAIL_POP12 (POPUP_ID12, BUSINESS_UNIT)';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
				
				BEGIN
                    EXECUTE IMMEDIATE 'CREATE INDEX NCDETAILPOP12002 ON NC_DETAIL_POP12 (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT)';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_DETAIL_POP12_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "NC_DETAIL_POP12_TRG"
                        BEFORE INSERT ON NC_DETAIL_POP12
                        FOR EACH ROW
                        WHEN ((NEW.NC_DETAIL_POP12_PK IS NULL) OR (NEW.NC_DETAIL_POP12_PK < 1))
                        BEGIN 
                            :NEW.NC_DETAIL_POP12_PK := NC_DETAIL_POP12_SEQ.NEXTVAL; 
                        END;';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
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