/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/20/2019
   versions: 7.10.9
      issue: 
       desc: Add new tables for PO Line Item Clause Staging
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190620d';
  res := update_begin_step(filename, '7.10.9');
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
			  'CREATE TABLE STG_PO_LINE_ITEM_CLAUSE(
				PO_LINE_ITEM_CLAUSE_ID NUMBER(10,0)  NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
				PO_NUMBER VARCHAR2(20 CHAR) NOT NULL,
				PO_LINE NUMBER(10,0) NOT NULL,
				CLAUSE_CODE VARCHAR2(20 CHAR),
				CLAUSE_DESC VARCHAR2(100 CHAR),
				CLAUSE_MTSN NUMBER(10,0),
				RELEASE_NUM NUMBER(10,0) NOT NULL,
				SHIPMENT_NUM NUMBER(10,0) NOT NULL,
				R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
				TRANS_TYPE VARCHAR2(1 CHAR) NOT NULL,
				ERROR_CODE NUMBER(1,0),
				ERROR_MSG CLOB,
				HOST_MRP_TYPE VARCHAR2(12 CHAR),
				HOST_ORGANIZATION VARCHAR2(10 CHAR) ,
				HOST_LAST_IMPORT_DATE DATE DEFAULT sysdate NOT NULL,
				HOST_LAST_MODIFIED_DATE DATE
			  )'; 

			  Execute Immediate
			  'ALTER TABLE STG_PO_LINE_ITEM_CLAUSE ADD CONSTRAINT STG_PO_LINE_ITEM_CLAUSE_PK PRIMARY KEY(PO_LINE_ITEM_CLAUSE_ID)';
			  
			  Execute Immediate 
			  'CREATE SEQUENCE STG_PO_LINE_ITEM_CLAUSE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

			  Execute Immediate
			  'CREATE OR REPLACE TRIGGER STG_PO_LINE_ITEM_CLAUSE_TRG BEFORE INSERT ON STG_PO_LINE_ITEM_CLAUSE FOR EACH ROW WHEN ((NEW.PO_LINE_ITEM_CLAUSE_ID IS NULL) OR (NEW.PO_LINE_ITEM_CLAUSE_ID = 0)) BEGIN :NEW.PO_LINE_ITEM_CLAUSE_ID := STG_PO_LINE_ITEM_CLAUSE_SEQ.NEXTVAL; END;';
			  exception
				WHEN already_exists THEN
					NULL; -- suppresses ORA-00955 exception 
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