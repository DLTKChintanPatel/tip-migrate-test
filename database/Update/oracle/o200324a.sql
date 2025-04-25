/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/24/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Create GT Calibration agent's additional stage tables
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200324a';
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
	  
		BEGIN
		Execute Immediate
			'CREATE TABLE STG_GT_CAL_RESULT(
				STG_GT_CAL_RESULT_ID NUMBER(10,0) NOT NULL,
				STG_GT_CAL_RECORD_ID NUMBER(10,0) NOT NULL,
				CRIT_SN NUMBER(10,0) NOT NULL,
				CRIT_REV NUMBER(10,0) NOT NULL,
				PASS_FAIL VARCHAR2(1 char) NULL,
				BEFORE_CAL VARCHAR2(8 char) NULL,
				AFTER_CAL VARCHAR2(8 char) NULL,
				LOGIN_ID VARCHAR2(8 char) NULL,
				SKILL_LEVEL VARCHAR2(10 char) NULL,
				OPERATION_STATUS VARCHAR2(10 char) NULL,
				CAL_RESULT_MEMO_TEXT CLOB NULL,
				REVISION_DATE DATE NULL,
				CRIT_TYPE VARCHAR2(1 char) NULL,
				CRIT_CODE_ORDER NUMBER(10,0) NULL,
				CRIT_GROUP_ORDER NUMBER(10,0) NULL,
				REVISION NUMBER(10,0) NOT NULL,
				IS_TEXT_REVISED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
				CRIT_CODE VARCHAR2(20 char) NULL,
				BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
				R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
				TRANS_TYPE VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
				ERROR_CODE NUMBER(1,0) NULL,
				ERROR_MSG CLOB NULL,
				CONSTRAINT STG_GT_CAL_RESULT_PK PRIMARY KEY (STG_GT_CAL_RESULT_ID)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			Execute Immediate 'CREATE SEQUENCE STG_GT_CAL_RESULT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
			
		BEGIN
			execute immediate
			'CREATE OR REPLACE TRIGGER STG_GT_CAL_RESULT_TRG BEFORE INSERT ON STG_GT_CAL_RESULT FOR EACH ROW WHEN ((NEW.STG_GT_CAL_RESULT_ID IS NULL) OR (NEW.STG_GT_CAL_RESULT_ID < 1)) BEGIN :NEW.STG_GT_CAL_RESULT_ID := STG_GT_CAL_RESULT_SEQ.NEXTVAL; END;';
		EXCEPTION
			WHEN editionable_error THEN NULL;
		END;
	
		BEGIN
		Execute Immediate
			'CREATE TABLE STG_GT_CAL_STD_USED (
				STG_GT_CAL_STD_USED_ID NUMBER(10,0) NOT NULL,
				STG_GT_CAL_RECORD_ID NUMBER(10,0) NOT NULL,
				TOOL_NUM VARCHAR2(32 char) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
				R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
				TRANS_TYPE VARCHAR2(1 char) DEFAULT ''A'' NOT NULL,
				ERROR_CODE NUMBER(1,0) NULL,
				ERROR_MSG CLOB NULL,
				CONSTRAINT STG_GT_CAL_STD_USED_PK PRIMARY KEY (STG_GT_CAL_STD_USED_ID)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			Execute Immediate 'CREATE SEQUENCE STG_GT_CAL_STD_USED_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate
			'CREATE OR REPLACE TRIGGER STG_GT_CAL_STD_USED_TRG BEFORE INSERT ON STG_GT_CAL_STD_USED FOR EACH ROW WHEN ((NEW.STG_GT_CAL_STD_USED_ID IS NULL) OR (NEW.STG_GT_CAL_STD_USED_ID < 1)) BEGIN :NEW.STG_GT_CAL_STD_USED_ID := STG_GT_CAL_STD_USED_SEQ.NEXTVAL; END;';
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