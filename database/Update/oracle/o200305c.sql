/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/05/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Create GT Calibration agent's stage table and add agent column in base table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
  v_column_exists number := 0;
BEGIN
  filename := 'o200305c';
  res := update_begin_step(filename, '10.0.0.11');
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
      Begin
		execute immediate
		'CREATE TABLE STG_GT_CAL_RECORD(
			TOOL_NUM VARCHAR2(32 char) NULL,
			START_DATE DATE NULL,
			COMPLETE_DATE DATE NULL,
			CAL_DUE_DATE DATE NULL,
			NEXT_CAL_DATE DATE NULL,
			END_LOGINID VARCHAR2(8 char) NULL,
			CAL_COMPLETE VARCHAR2(1 char) NOT NULL,
			CERTIFICATE_NUM VARCHAR2(30 char) NULL,
			NCSN NUMBER(10,0) NULL,
			CAL_PASS_FAIL VARCHAR2(1 char) NULL,
			CAL_RECORD_MTSN NUMBER(10,0) NULL,
			CAL_ADJ_REQ VARCHAR2(1 char) NULL,
			ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
			V_NUMBER VARCHAR2(30 char) NULL,
			STARTED_BY VARCHAR2(8 char) NULL,
			WHO_MODIFIED VARCHAR2(8 char) NULL,
			DATE_MODIFIED DATE NULL,
			TEMPERATURE NUMBER(5,2) NULL,
			HUMIDITY NUMBER(5,2) NULL,
			PM_TYPE VARCHAR2(15 char) NULL,
			CAL_TYPE VARCHAR2(1 char) NOT NULL,
			PM_COMPLETE VARCHAR2(1 char) NOT NULL,
			SITE_CODE VARCHAR2(15 char) NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
			TRANS_TYPE VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
			ERROR_CODE NUMBER(1,0) NULL,
			ERROR_MSG CLOB NULL,
			HOST_LAST_MODIFIED_DATE DATE NULL,
			HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL,
			HOST_MRP_TYPE VARCHAR2(20 char) DEFAULT ''TIPQA'' NOT NULL,
			HOST_ORGANIZATION VARCHAR2(10 char) NULL,
			STG_GT_CAL_RECORD_PK NUMBER(10,0) NOT NULL
		)';

		execute immediate
		'ALTER TABLE STG_GT_CAL_RECORD ADD CONSTRAINT STG_GT_CAL_RECORD_PK PRIMARY KEY (STG_GT_CAL_RECORD_PK)';
		
		execute immediate
		'CREATE SEQUENCE STG_GT_CAL_RECORD_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		
		BEGIN
		  EXECUTE IMMEDIATE
			'DROP TRIGGER STG_GT_CAL_RECORD_TRG';
		EXCEPTION 
			WHEN trigger_does_not_exist THEN NULL;
		END;
		
		BEGIN
			execute immediate
			'CREATE OR REPLACE TRIGGER STG_GT_CAL_RECORD_TRG BEFORE INSERT ON STG_GT_CAL_RECORD FOR EACH ROW WHEN ((NEW.STG_GT_CAL_RECORD_PK IS NULL) OR (NEW.STG_GT_CAL_RECORD_PK < 1)) BEGIN :NEW.STG_GT_CAL_RECORD_PK := STG_GT_CAL_RECORD_SEQ.NEXTVAL; END;';
		EXCEPTION
			WHEN editionable_error THEN NULL;
		END;
	
	  EXCEPTION
	    WHEN already_exists THEN
		  NULL; 
	  end;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'HOST_MRP_TYPE'
		  and upper(table_name) = 'GT_CAL_RECORD';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE GT_CAL_RECORD ADD HOST_MRP_TYPE VARCHAR2(20 char) NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'HOST_LAST_IMPORT_DATE'
		  and upper(table_name) = 'GT_CAL_RECORD';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE GT_CAL_RECORD ADD HOST_LAST_IMPORT_DATE DATE NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'HOST_MRP_TYPE'
		  and upper(table_name) = 'GT_CAL_RECORD';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE GT_CAL_RECORD ADD HOST_MRP_TYPE VARCHAR2(20 char) NULL';
	  end if;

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