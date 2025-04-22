/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 11/06/2024
    versions: 10.19
    issue: 2265104
    desc: create tables AM_MARINE_LOCATION_POPUP if not exists
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
    editionable_error EXCEPTION;
    PRAGMA EXCEPTION_INIT(editionable_error, -38824);
	
BEGIN
	filename := 'o241106b';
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
                    EXECUTE IMMEDIATE 'CREATE TABLE AM_MARINE_LOCATION_POPUP (
                        AM_MARINE_LOCATION_POPUP_PK NUMERIC(10, 0) NOT NULL,
                        BUSINESS_UNIT VARCHAR2(3) NOT NULL,
                        AMSN NUMERIC(10, 0) NOT NULL,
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
                        LOCATION_COMMENT_MTSN NUMERIC(10),
                        LONGITUDINAL VARCHAR2(20),
                        LONGITUDINAL_DIMENSION VARCHAR2(30),
                        MODULE VARCHAR2(3),
                        PORT_CENTER_STARBOARD_FRAME VARCHAR2(1),
                        WHO_MODIFIED VARCHAR2(8),

                        CONSTRAINT AM_MARINE_LOCATION_POPUP_PK PRIMARY KEY (AM_MARINE_LOCATION_POPUP_PK)
                    )';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX AM_MARINE_LOCATION_POPUP001 ON AM_MARINE_LOCATION_POPUP (AMSN, BUSINESS_UNIT)';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE SEQUENCE AM_MARINE_LOCATION_POPUP_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
                    EXCEPTION
                        WHEN object_exists THEN NULL;
                END;
                
                BEGIN
                    EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER "AM_MARINE_LOCATION_POPUP_TRG"
                        BEFORE INSERT ON AM_MARINE_LOCATION_POPUP
                        FOR EACH ROW
                        WHEN ((NEW.AM_MARINE_LOCATION_POPUP_PK IS NULL) OR (NEW.AM_MARINE_LOCATION_POPUP_PK < 1))
                        BEGIN 
                            :NEW.AM_MARINE_LOCATION_POPUP_PK := AM_MARINE_LOCATION_POPUP_SEQ.NEXTVAL; 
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