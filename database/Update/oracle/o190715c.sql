/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2019
   versions: 7.10.10
      issue: TQ-96
       desc: Add new table STG_WO_PICK_LIST
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190715c';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM STG_WO_PICK_LIST';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'CREATE TABLE STG_WO_PICK_LIST (
			WO_PICK_LIST_ID number(10,0) NOT NULL,
			WORK_ORDER varchar2(50 char) NOT NULL,
			PICKLIST_SEQ_NO number(14,4) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			R_STATUS varchar2(1 char) DEFAULT (''A'') NOT NULL,
			TRANS_TYPE varchar2(1 char) NOT NULL,
			COMPONENT varchar2(50 char) NOT NULL,
			COMPONENT_DESC varchar2(75 char),
			COMPONENT_REV varchar2(10 char),
			WAREHOUSE varchar2(8 char),
			OPERATION varchar2(15 char),
			FLOOR_STOCK_CODE varchar2(1 char),
			STOCK_LOCATION varchar2(7 char),
			QTY_REQUIRED number(14,4),
			QTY_ISSUED number(14,4),
			BATCH_LOT_CODE varchar2(50 char),
			DATE_CODE varchar2(20 char),
			RECEIVER_NUMBER varchar2(50 char),
			SERIAL_NUMBER varchar2(40 char),
			ERROR_CODE NUMBER(1,0) NULL,
			ERROR_MSG CLOB,
			HEAT_CODE varchar2(20 char),
			LOWER_WORK_ORDER varchar2(50 char),
			LL_COMPONENT_BOM_CONFIG_ID varchar2(20 char),
			HOST_LAST_IMPORT_DATE DATE default sysdate NOT NULL,
			HOST_LAST_MODIFIED_DATE DATE,
			HOST_MRP_TYPE VARCHAR2(20 char) default ''TIPQA'' NOT NULL,
			HOST_ORGANIZATION VARCHAR2(10 char)
			)'; 

			Execute Immediate
			'ALTER TABLE STG_WO_PICK_LIST ADD CONSTRAINT STG_WO_PICK_LIST_PK PRIMARY KEY (WO_PICK_LIST_ID)';
		  
			Execute Immediate 
			'CREATE SEQUENCE STG_WO_PICK_LIST_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

			Execute Immediate
			'CREATE OR REPLACE TRIGGER STG_WO_PICK_LIST_TRG BEFORE INSERT ON STG_WO_PICK_LIST FOR EACH ROW WHEN ((NEW.WO_PICK_LIST_ID IS NULL) OR (NEW.WO_PICK_LIST_ID = 0)) BEGIN :NEW.WO_PICK_LIST_ID := STG_WO_PICK_LIST_SEQ.NEXTVAL; END;';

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