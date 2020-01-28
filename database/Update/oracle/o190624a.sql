/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/24/2019
   versions: 7.10.9
      issue: 
       desc: Add new tables for BOM upper and lower Staging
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
  filename := 'o190624a';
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
			  'CREATE TABLE STG_BOM_UPPER (
				BOM_UPPER_ID NUMBER(10,0) NOT NULL,
				UL_PART_NUMBER VARCHAR2(50 char) NOT NULL,
				UL_PART_REV VARCHAR2(6 char),
				BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
				R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
				TRANS_TYPE VARCHAR2(1 char) NOT NULL,
				WORK_ORDER VARCHAR2(50 char),
				UL_BOM_MTSN NUMBER(10,0),
				ATTACHMENT_GRP NUMBER(10,0) DEFAULT 0 NOT NULL,
				ALTERNATE VARCHAR2(10 char),
				BOM_CONFIG_ID NUMBER(10,0),
				ERROR_CODE NUMBER(1,0),
				ERROR_MSG CLOB NULL,
				HOST_LAST_IMPORT_DATE DATE default sysdate NOT NULL,
				HOST_LAST_MODIFIED_DATE DATE,
				HOST_MRP_TYPE VARCHAR2(20 char) default ''TIPQA'' NOT NULL,
				HOST_ORGANIZATION VARCHAR2(10 char)
			  )'; 

			  Execute Immediate
			  'ALTER TABLE STG_BOM_UPPER add constraint STG_BOM_UPPER_PK primary key (BOM_UPPER_ID)';
			  
			  Execute Immediate 
			  'CREATE SEQUENCE STG_BOM_UPPER_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

			  Execute Immediate 
			  'CREATE OR REPLACE TRIGGER STG_BOM_UPPER_TRG BEFORE INSERT ON STG_BOM_UPPER FOR EACH ROW WHEN ((NEW.BOM_UPPER_ID IS NULL) OR (NEW.BOM_UPPER_ID = 0)) BEGIN :NEW.BOM_UPPER_ID := STG_BOM_UPPER_SEQ.NEXTVAL; END;';
			  	   exception
					  WHEN already_exists THEN
						NULL; -- suppresses ORA-00955 exception
	  END;
		
	BEGIN
			Execute Immediate 
			  'CREATE TABLE STG_BOM_LOWER (
				BOM_LOWER_ID NUMBER(10,0) NOT NULL,
				BOM_UPPER_ID NUMBER(10,0) NOT NULL,
				LL_ORDER NUMBER(13,6) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
				R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
				TRANS_TYPE VARCHAR2(1 char) NOT NULL,
				LL_PART_NUMBER VARCHAR2(50 char) NOT NULL,
				LL_PART_REV VARCHAR2(6 char),
				LL_QUANTITY NUMBER(14,4),
				LL_CUST_CODE VARCHAR2(10 char),
				LL_REF_DESIGNATOR VARCHAR2(255 char),
				TRACE_BY_SERIAL_NUMBER VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				TRACE_BY_LOT_CODE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				TRACE_BY_DATE_CODE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				TRACE_BY_RECEIVER_NUMBER VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				LL_QTY_TYPE VARCHAR2(1 char),
				LL_COMPONENT_FIND_NUMBER VARCHAR2(4 char),
				LL_COMPONENT_LN_NUMBER NUMBER(10,0),
				LL_COMPONENT_TYPE VARCHAR2(1 char),
				LL_COMPONENT_RELEASE VARCHAR2(1 char) DEFAULT ''T'' NOT NULL,
				LL_COMPONENT_RELEASE_DATE DATE,
				LL_COMPONENT_BOM_CONFIG_ID VARCHAR2(20 char),
				LL_MAKE_BUY VARCHAR2(1 char),
				LL_EFFECT_START_DATE DATE,
				LL_EFFECT_END_DATE DATE,
				TRACE_BY_UID VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				TRACE_BY_HEAT_CODE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				TRACE_BY_WORK_ORDER VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				TRACE_BY_SHELF_LIFE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				LIFE_CYCLE_DURATION NUMBER(10,0),
				TIME_CONTROLLED_ITEM VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				SOFTWARE_REQUIRED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				ITEM_TYPE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				SOFTWARE_TYPE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				PHANTOM_NEXT_ASSEMBLY VARCHAR2(50 char),
				ECP_NUMBER VARCHAR2(30 char),
				LL_CUST_MTSN NUMBER(10,0),
				ATTACHMENT_GRP NUMBER(10,0) DEFAULT 0 NOT NULL
			  )'; 

			  Execute Immediate
			  'ALTER TABLE STG_BOM_LOWER add constraint STG_BOM_LOWER_PK primary key (BOM_LOWER_ID)';
			  
			  Execute Immediate 
			  'CREATE SEQUENCE STG_BOM_LOWER_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

			  Execute Immediate 
			  'CREATE OR REPLACE TRIGGER STG_BOM_LOWER_TRG BEFORE INSERT ON STG_BOM_LOWER FOR EACH ROW WHEN ((NEW.BOM_LOWER_ID IS NULL) OR (NEW.BOM_LOWER_ID = 0)) BEGIN :NEW.BOM_LOWER_ID := STG_BOM_LOWER_SEQ.NEXTVAL; END;';	 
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