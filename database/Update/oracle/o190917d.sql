/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/12/2019
   versions: 
      issue: 
       desc: Add G_LOT_TRANSACTIONS table
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o190917d';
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
	  'CREATE TABLE G_LOT_TRANSACTIONS(
	    G_LOT_TRANSACTIONS_PK NUMBER(10,0)  NOT NULL,
	    HOST_ORGANIZATION VARCHAR2(20 CHAR),
	    BUSINESS_UNIT varchar2(3 char) NOT NULL,
	    WAREHOUSE varchar2(8  char),
	    PART_NUMBER varchar2(50 char) NOT NULL,
	    PART_DESC varchar2(240 char),
	    PART_DESC2 varchar2(240 char),
	    UNIT_OF_MEASURE varchar2(3 char),
	    PART_REVISION varchar2(3 char),
	    SUBINVENTORY varchar2(20 char) NOT NULL,
	    LOCATOR_ID NUMBER(10,0),
	    LOCATION_DESCRIPTION varchar2(50 char),
	    "ROW"	varchar2(40 char),
	    RACK varchar2(40 char),
	    BIN varchar2(40 char),
	    PROJECT_ID varchar2(40 char),
	    TASK_ID varchar2(40 char),
	    DELIMITER varchar2(1 char),
	    "LOCATOR"	varchar2(204 char),
	    LOT_NUMBER varchar2(80 char),
	    EXPIRATION_DATE DATE,
	    PLANNING_GROUP varchar2(30 char),
	    TRANSACTION_QUANTITY varchar2(1 char),
	    R_STATUS varchar2(1 char) DEFAULT ''A'' NOT NULL,
	    HOST_LAST_IMPORT_DATE DATE,
	    HOST_MRP_TYPE varchar2(24 char)
	   )'; 

	  Execute Immediate
	  'ALTER TABLE G_LOT_TRANSACTIONS ADD CONSTRAINT G_LOT_TRANSACTIONS_PK PRIMARY KEY (G_LOT_TRANSACTIONS_PK)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE G_LOT_TRANSACTIONS_SEQ START WITH 1 INCREMENT BY 1 CACHE 20';

      BEGIN
          Execute Immediate
          'CREATE OR REPLACE TRIGGER G_LOT_TRANSACTIONS_SEQ_TR
            BEFORE INSERT ON G_LOT_TRANSACTIONS
            FOR EACH ROW
            WHEN ((NEW.G_LOT_TRANSACTIONS_PK IS NULL) OR (NEW.G_LOT_TRANSACTIONS_PK < 1))
            BEGIN
              :NEW.G_LOT_TRANSACTIONS_PK := G_LOT_TRANSACTIONS_SEQ.NEXTVAL;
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