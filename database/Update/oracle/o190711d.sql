/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for receiver interface
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190711d';
  res := update_begin_step(filename, '7.10.10');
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_RECEIVER';
	   EXCEPTION
		  WHEN table_not_exists THEN 
		   Execute Immediate 
		   'CREATE TABLE STG_RECEIVER (
			RECEIVER_ID NUMBER(10,0)  NOT NULL,
			RECEIVER_NUM VARCHAR2(50 CHAR) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			PART_NUMBER VARCHAR2(50 CHAR),
			PART_REVISION VARCHAR2(10 CHAR),
			SUPPLIER VARCHAR2(30 CHAR),
			MANUFACTURER VARCHAR2(25 CHAR),
			PROJECT VARCHAR2(50 CHAR),
			PO_NUMBER VARCHAR2(20 CHAR),
			LINE_NUMBER NUMBER(10,0),
			COMM_REF_NUM VARCHAR2(81 CHAR),
			HOST_ORDER_NUMBER VARCHAR2(50 CHAR),
			INSP_REQUIRED VARCHAR2(1 CHAR),
			LOT_QTY NUMBER(14,4),
			DATE_REC DATE,
			DUE_DATE DATE,
			PURCH_PRICE NUMBER(15,4),
			FACTORY_CODE VARCHAR2(10 CHAR),
			LOCATION VARCHAR2(20 CHAR),
			R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
			WAREHOUSE VARCHAR2(8 CHAR),
			DATE_COMPLETED DATE,
			PART_BUYER VARCHAR2(12 CHAR),
			HOST_PO_KEY NUMBER(10,0),
			SITE_CODE VARCHAR2(15 CHAR),
			UNIT_OF_MEASURE VARCHAR2(4 CHAR),
			INSP_PRIORITY VARCHAR2(1 CHAR),
			MFG_PART_NUMBER VARCHAR2(50 CHAR),
			SUPPLIER_PART_NUMBER VARCHAR2(50 CHAR),
			RECEIPT_LINE NUMBER(10,0),
			CUSTOMER_NUMBER VARCHAR2(30 CHAR),
			ATTACHMENT_GRP NUMBER(10,0) DEFAULT 0 NOT NULL,
			ATTACHMENT_ONLY_UPDATE VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
			RELEASE_NUM NUMBER(10,0),
			RECEIPT_NUM VARCHAR2(20 CHAR),
			INSP_ORIGIN VARCHAR2(1 CHAR),
			TRANSACTION_TYPE VARCHAR2(12 CHAR),
			PARENT_TRANSACTION_ID VARCHAR2(50 CHAR),
			LOT_NUMBER VARCHAR2(50 CHAR),
			TRANS_TYPE VARCHAR2(1 CHAR) NOT NULL,
			HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL,
			HOST_LAST_MODIFIED_DATE DATE,
			HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL,
			HOST_ORGANIZATION VARCHAR2(10 CHAR),
			ERROR_CODE NUMBER(1,0),
			ERROR_MSG CLOB,
			SHIPMENT_NUM NUMBER(10,0),
			WORK_ORDER VARCHAR2(50 CHAR),
			STEP_ORDER  NUMBER(10,0),
			STEP_ORDER_DESC VARCHAR2(60 CHAR)
		  )'; 

		  Execute Immediate
	      'ALTER TABLE STG_RECEIVER ADD CONSTRAINT STG_RECEIVER_PK PRIMARY KEY(RECEIVER_ID)';
	  
	      Execute Immediate 
	      'CREATE SEQUENCE STG_RECEIVER_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

	      Execute Immediate
	      'CREATE OR REPLACE TRIGGER STG_RECEIVER_TRG BEFORE INSERT ON STG_RECEIVER FOR EACH ROW WHEN ((NEW.RECEIVER_ID IS NULL) OR (NEW.RECEIVER_ID = 0)) BEGIN :NEW.RECEIVER_ID := STG_RECEIVER_SEQ.NEXTVAL; END;';
	  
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