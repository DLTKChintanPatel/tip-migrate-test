/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for serial number interface
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190711a';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_SERIAL_NUM';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			  'CREATE TABLE STG_SERIAL_NUM (
				SERIAL_NUM_ID NUMBER(10,0) NOT NULL,
				RECEIVER_NUM VARCHAR2(50 CHAR) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
				SERIAL_NUMBER VARCHAR2(40 CHAR),
				R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
				DATE_CODE VARCHAR2(20 CHAR),
				QUANTITY NUMBER(14,4),
				LOT_CODE VARCHAR2(50 CHAR),
				TRANS_TYPE VARCHAR2(1 CHAR),
				HEAT_CODE VARCHAR2(20 CHAR),
				ERROR_CODE NUMBER(1,0),
				ERROR_MSG CLOB,
				SYSTEM_LOT VARCHAR2(30 CHAR),
				MANUFACTURER VARCHAR2(25 CHAR),
				HOST_LAST_MODIFIED_DATE DATE,
				HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL,
				HOST_MRP_TYPE VARCHAR2(20 CHAR)  DEFAULT ''TIPQA'' NOT NULL,
				HOST_ORGANIZATION VARCHAR2(10 CHAR),
				SHELF_LIFE_EXPIRE DATE,
				ACTION VARCHAR2(1 CHAR),
				HOST_ORDER_NUMBER VARCHAR2(50 CHAR)
			  )'; 
		    
			Execute Immediate
		    'ALTER TABLE STG_SERIAL_NUM ADD CONSTRAINT STG_SERIAL_NUM_PK PRIMARY KEY(SERIAL_NUM_ID)';
		  
		    Execute Immediate 
		    'CREATE SEQUENCE STG_SERIAL_NUM_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

		    Execute Immediate
		    'CREATE OR REPLACE TRIGGER STG_SERIAL_NUM_TRG BEFORE INSERT ON STG_SERIAL_NUM FOR EACH ROW WHEN ((NEW.SERIAL_NUM_ID IS NULL) OR (NEW.SERIAL_NUM_ID = 0)) BEGIN :NEW.SERIAL_NUM_ID := STG_SERIAL_NUM_SEQ.NEXTVAL; END;';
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