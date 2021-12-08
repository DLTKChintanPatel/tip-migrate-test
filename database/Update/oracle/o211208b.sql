/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/08/2021
   versions: 10.0.0.16
      issue: TWJ-6080
       desc: Added new table EXTERNAL_CLOCK_DATA
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211208b';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  
        BEGIN
        Execute Immediate
            'CREATE TABLE EXTERNAL_CLOCK_DATA (
                LOGINID VARCHAR2(8 CHAR) NOT NULL,
                BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
                TRANSACT_TYPE VARCHAR2(1 CHAR) NOT NULL,
                TIME_CHARGE_TYPE VARCHAR2(1 CHAR) NOT NULL,
                EVENT_OFFLINE VARCHAR2(1 CHAR) NOT NULL,
                CLOCK_IN_OUT_TIME DATE NOT NULL,
                BU_TIME_ZONE VARCHAR2(35 CHAR) DEFAULT ''UTC'' NOT NULL,
                LABOR_TYPE VARCHAR2(3 CHAR) NOT NULL,
                ORG_ID VARCHAR2(10 CHAR),
                WORK_ORDER VARCHAR2(50 CHAR),
                STEP_ORDER NUMBER(10, 0),
                EXTERNAL_CLOCK_DATA_PK NUMBER(10, 0) NOT NULL,
                WORK_CENTER VARCHAR2(30 CHAR),
                CLOCKED_OUT VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
                CONSTRAINT EXTERNAL_CLOCK_DATA_PK PRIMARY KEY (EXTERNAL_CLOCK_DATA_PK)
            )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'CREATE UNIQUE INDEX EXTERNAL_CLOCK_DATA_PK ON EXTERNAL_CLOCK_DATA (EXTERNAL_CLOCK_DATA_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;
        
        BEGIN
            Execute Immediate 'CREATE INDEX EXTERNAL_CLOCK_DATA001 ON EXTERNAL_CLOCK_DATA (LOGINID, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'CREATE SEQUENCE  "EXTERNAL_CLOCK_DATA_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;
            
        BEGIN
        Execute Immediate
            'CREATE OR REPLACE TRIGGER EXTERNAL_CLOCK_DATA_TRG
                BEFORE INSERT ON EXTERNAL_CLOCK_DATA
                FOR EACH ROW
                WHEN ((NEW.EXTERNAL_CLOCK_DATA_PK IS NULL) OR (NEW.EXTERNAL_CLOCK_DATA_PK < 1)) BEGIN
                :NEW.EXTERNAL_CLOCK_DATA_PK := EXTERNAL_CLOCK_DATA_SEQ.NEXTVAL;
                END;';
        END;
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/
Exit;