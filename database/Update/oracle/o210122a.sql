/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: TIP Tech team
       date: 01/22/2021
   versions: 
      issue: TWJ-2252, TWJ-2255
       desc: Add STG_INV_TRANSACTIONS table for interfaces
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
  v_pk_exists number := 0;
BEGIN
  filename := 'o210122a';
  res := update_begin_step(filename, '10.0.0.15');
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
			'CREATE TABLE STG_INV_TRANSACTIONS (
				STG_INV_TRANSACTION_ID  NUMBER(10,0)  NOT NULL,
				ORGANIZATION_ID  VARCHAR2(20 CHAR),
				WAREHOUSE VARCHAR2(15 CHAR),
				PART_NUMBER VARCHAR2(50 CHAR) NOT NULL,
				UNIT_OF_MEASURE VARCHAR2(3 CHAR),
				INVENTORY_ITEM_ID VARCHAR2(50 CHAR) NOT NULL,
				PART_DESCRIPTION  VARCHAR2(240 CHAR),
				PART_REVISION VARCHAR2(20 CHAR),
				SUBINVENTORY VARCHAR2(20 CHAR) NOT NULL,
				LOCATOR_ID NUMBER(19,0),
				LOCATION_DESCRIPTION VARCHAR2(50 CHAR),
				ROW_OR_SHELF VARCHAR2(40 CHAR),
				RACK VARCHAR2(40 CHAR),
				BIN VARCHAR2(40 CHAR),
				PROJECT_ID NUMBER(19,0),
				TASK_ID NUMBER(19,0),
				SERIAL_NUMBER VARCHAR2(40 CHAR),
				SN_LOT_NUMBER VARCHAR2(80 CHAR),
				SERIAL_NUMBER_STATUS VARCHAR2(40 CHAR),
				LOT_NUMBER VARCHAR2(80 CHAR),
				LOT_EXPIRATION_DATE DATE,
				PLANNING_GROUP VARCHAR2(30 CHAR),
				TRANSACTION_QUANTITY NUMBER(22,10),
				CREATE_TXN_ID  NUMBER(19,0),
				LAST_UPDATE_TXN_ID  NUMBER(19,0),
				HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL,
				HOST_LAST_MODIFIED_DATE DATE DEFAULT SYSDATE,
				BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
				R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
				TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
				ERROR_CODE NUMBER(1,0),
				ERROR_MSG CLOB,
				HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL
			)';
		EXCEPTION
		WHEN object_exists THEN
			NULL;
		END;


		SELECT count(*) into v_pk_exists FROM all_constraints 
			WHERE upper(table_name) = 'STG_INV_TRANSACTIONS' 
			AND CONSTRAINT_TYPE = 'P';
		IF (v_pk_exists = 0) THEN
			Execute Immediate 'ALTER TABLE STG_INV_TRANSACTIONS ADD CONSTRAINT STG_INV_TRANSACTION_PK PRIMARY KEY(STG_INV_TRANSACTION_ID)';
		END IF;

	  
	  	BEGIN
			Execute Immediate 'CREATE SEQUENCE STG_INV_TRANSACTION_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		WHEN object_exists THEN
			NULL;
		END;
	  
        BEGIN
		Execute Immediate 
		'CREATE OR REPLACE TRIGGER STG_INV_TRANSACTION_SEQ_TR
			BEFORE INSERT ON STG_INV_TRANSACTIONS
			FOR EACH ROW 
			WHEN ((NEW.STG_INV_TRANSACTION_ID IS NULL) OR (NEW.STG_INV_TRANSACTION_ID < 1))
			BEGIN
			:NEW.STG_INV_TRANSACTION_ID := STG_INV_TRANSACTION_SEQ.NEXTVAL; 
			END;';
			EXCEPTION
              WHEN editionable_error THEN NULL;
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