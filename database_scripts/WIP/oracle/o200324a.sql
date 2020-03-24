/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/24/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Create GT Calibration agent's additional stage tables and modifying existing base tables
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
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
          Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD RENAME COLUMN  STG_GT_CAL_RECORD_PK TO STG_GT_CAL_RECORD_ID';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
       
        BEGIN
          Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD DROP COLUMN  CAL_RECORD_MTSN';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
	      Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD ADD CAL_RECORD_MEMO_TEXT CLOB';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
	 
		execute immediate
		'CREATE TABLE STG_GT_CAL_RESULT(
			STG_GT_CAL_RESULT_PK NUMBER(10,0) NOT NULL,
			STG_GT_CAL_RECORD_ID NUMBER(10,0) NOT NULL,
			CRIT_SN NUMBER(10,0) NOT NULL,
			CRIT_REV NUMBER(10,0) NOT NULL,
			PASS_FAIL VARCHAR2(1) NULL,
			BEFORE_CAL VARCHAR2(8) NULL,
			AFTER_CAL VARCHAR2(8) NULL,
			LOGIN_ID VARCHAR2(8) NULL,
			SKILL_LEVEL VARCHAR2(10) NULL,
			OPERATION_STATUS VARCHAR2(10) NULL,
			CAL_RESULT_MEMO_TEXT CLOB NULL,
			REVISION_DATE DATE NULL,
			CRIT_TYPE VARCHAR2(1) NULL,
			CRIT_CODE_ORDER NUMBER(10,0) NULL,
			CRIT_GROUP_ORDER NUMBER(10,0) NULL,
			REVISION NUMBER(10,0) NOT NULL,
			IS_TEXT_REVISED VARCHAR2(1) DEFAULT ''F'' NOT NULL,
			CRIT_CODE VARCHAR2(20) NULL,
			BUSINESS_UNIT VARCHAR2(3) NOT NULL,
			R_STATUS VARCHAR2(1) DEFAULT ''A'' NOT NULL,
			TRANS_TYPE VARCHAR2(1) DEFAULT ''A'' NOT NULL,
			ERROR_CODE NUMBER(1,0) NULL,
			ERROR_MSG CLOB NULL
		)';

		execute immediate
		'ALTER TABLE STG_GT_CAL_RESULT ADD CONSTRAINT STG_GT_CAL_RESULT_PK PRIMARY KEY (STG_GT_CAL_RESULT_PK)';
		
		execute immediate
		'CREATE SEQUENCE STG_GT_CAL_RESULT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		
		execute immediate
		'CREATE OR REPLACE TRIGGER STG_GT_CAL_RESULT_TRG BEFORE INSERT ON STG_GT_CAL_RESULT FOR EACH ROW WHEN ((NEW.STG_GT_CAL_RESULT_PK IS NULL) OR (NEW.STG_GT_CAL_RESULT_PK < 1)) BEGIN :NEW.STG_GT_CAL_RESULT_PK := STG_GT_CAL_RESULT_SEQ.NEXTVAL; END;';
	
	
		execute immediate
		'CREATE TABLE STG_GT_CAL_STD_USED(
			STG_GT_CAL_STD_USED_PK NUMBER(10,0) NOT NULL,
			STG_GT_CAL_RECORD_ID NUMBER(10,0) NOT NULL,
			TOOL_NUM VARCHAR2(32) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3) NOT NULL,
			R_STATUS VARCHAR2(1) DEFAULT ''A'' NOT NULL,
			TRANS_TYPE VARCHAR2(1) DEFAULT ''A'' NOT NULL,
			ERROR_CODE NUMBER(1,0) NULL,
			ERROR_MSG CLOB NULL
		)';

		execute immediate
		'ALTER TABLE STG_GT_CAL_STD_USED ADD CONSTRAINT STG_GT_CAL_STD_USED_PK PRIMARY KEY (STG_GT_CAL_STD_USED_PK)';
		
		execute immediate
		'CREATE SEQUENCE STG_GT_CAL_STD_USED_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		
		execute immediate
		'CREATE OR REPLACE TRIGGER STG_GT_CAL_STD_USED_TRG BEFORE INSERT ON STG_GT_CAL_STD_USED FOR EACH ROW WHEN ((NEW.STG_GT_CAL_STD_USED_PK IS NULL) OR (NEW.STG_GT_CAL_STD_USED_PK < 1)) BEGIN :NEW.STG_GT_CAL_STD_USED_PK := STG_GT_CAL_STD_USED_SEQ.NEXTVAL; END;';
	
		BEGIN
          Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD DROP COLUMN ATTACHMENT_GRP';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
	      Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD ADD FILE_ATTACHMENT BLOB';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
       
       BEGIN
	      Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD ADD ATTACHMENT_FILE_NAME VARCHAR2(100 char)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;

		-- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;