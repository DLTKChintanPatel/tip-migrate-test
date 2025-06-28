/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/12/2019
   versions: 
      issue: 
       desc: Add G_SN_TRANSACTIONS table
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o190917b';
  res := update_begin_step(filename, '10.0.0.06');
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
	  Execute Immediate 
	  'CREATE TABLE G_SN_TRANSACTIONS (
	    G_SN_TRANSACTIONS_PK NUMBER(10,0),
	    HOST_ORGANIZATION VARCHAR2(20 CHAR),
	    BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
	    WAREHOUSE VARCHAR2(8 CHAR),
	    PART_NUMBER VARCHAR2(50 CHAR) NOT NULL,
	    PART_DESC VARCHAR2(240 CHAR),
	    PART_DESC2 VARCHAR2(240 CHAR),
	    UNIT_OF_MEASURE VARCHAR2(3 CHAR),	
	    PART_REVISION VARCHAR2(3 CHAR),
	    SUBINVENTORY VARCHAR2(20 CHAR) NOT NULL,
	    LOCATOR_ID NUMBER(10,0),
	    LOCATION_DESCRIPTION VARCHAR2(50 CHAR),
	    "ROW" VARCHAR2(40 CHAR),
	    RACK VARCHAR2(40 CHAR),
	    BIN VARCHAR2(40 CHAR),
	    PROJECT_ID VARCHAR2(40 CHAR),
	    TASK_ID VARCHAR2(40 CHAR),
	    DELIMITER VARCHAR2(1 CHAR),
	    "LOCATOR" VARCHAR2(204 CHAR),
	    SERIALNUM VARCHAR2(40 CHAR) NOT NULL,
	    LOT_NUMBER VARCHAR2(80 CHAR),
	    TRANSACTION_QUANTITY VARCHAR2(1 CHAR),
	    PLANNING_GROUP VARCHAR2(30 CHAR),
	    R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
	    HOST_LAST_IMPORT_DATE DATE,
	    HOST_MRP_TYPE VARCHAR2(24 CHAR)
	  )'; 

	  Execute Immediate
	  'ALTER TABLE G_SN_TRANSACTIONS ADD CONSTRAINT G_SN_TRANSACTIONS_PK PRIMARY KEY (G_SN_TRANSACTIONS_PK)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE G_SN_TRANSACTIONS_SEQ START WITH 1 INCREMENT BY 1 CACHE 20';

      BEGIN
	    Execute Immediate
          'CREATE OR REPLACE TRIGGER G_SN_TRANSACTIONS_SEQ_TR
            BEFORE INSERT ON G_SN_TRANSACTIONS
            FOR EACH ROW
            WHEN ((NEW.G_SN_TRANSACTIONS_PK IS NULL) OR (NEW.G_SN_TRANSACTIONS_PK < 1))
            BEGIN
              :NEW.G_SN_TRANSACTIONS_PK := G_SN_TRANSACTIONS_SEQ.NEXTVAL;
            END;';
        EXCEPTION WHEN editionable_error THEN NULL;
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