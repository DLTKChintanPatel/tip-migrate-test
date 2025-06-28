/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: Trying to create existing Table SR_PART_NUMBER_STATUS_AUDIT if does not exist, as no hbm existed before for this table and db created with dbUpdater does not have this table
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210616d';
  res := update_begin_step(filename, '10.0.0.16');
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
		'CREATE TABLE SR_PART_NUMBER_STATUS_AUDIT
    (
      "SUPPLIER_NUMBER" VARCHAR2(30 CHAR) NOT NULL, 
      "PART_NUMBER" VARCHAR2(50 CHAR) NOT NULL, 
      "SUPPLIER_STATUS" VARCHAR2(20 CHAR) NOT NULL, 
      "SITE_CODE" VARCHAR2(15 CHAR) NOT NULL, 
      "WHO_MODIFIED" VARCHAR2(8 CHAR) NOT NULL, 
      "DATE_MODIFIED" DATE NOT NULL, 
      "HOST_MRP_TYPE" VARCHAR2(12 CHAR), 
      "HOST_ORGANIZATION" VARCHAR2(10 CHAR), 
      "HOST_LAST_IMPORT_DATE" DATE, 
      "BUSINESS_UNIT" VARCHAR2(3 CHAR) NOT NULL, 
      "UPDATE_TYPE" VARCHAR2(10 CHAR) NOT NULL, 
      "EFFECTIVE_FROM" DATE, 
      "EFFECTIVE_TO" DATE, 
      "SR_PART_NUM_STATUS_AUDIT_PK" NUMBER(10,0) NOT NULL, 
      CONSTRAINT "SR_PART_NUM_STATUS_AUDIT_PK" PRIMARY KEY ("SR_PART_NUM_STATUS_AUDIT_PK")
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE INDEX SR_PART_NUMBER_STATUS_AUDIT01 ON SR_PART_NUMBER_STATUS_AUDIT (SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	
	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  SR_PART_NUM_STATUS_AUDIT_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER SR_PART_NUM_STATUS_AUDIT_TRG
      BEFORE INSERT ON SR_PART_NUMBER_STATUS_AUDIT
      FOR EACH ROW 
       WHEN ((NEW.SR_PART_NUM_STATUS_AUDIT_PK IS NULL) OR (NEW.SR_PART_NUM_STATUS_AUDIT_PK < 1)) BEGIN
        :NEW.SR_PART_NUM_STATUS_AUDIT_PK := SR_PART_NUM_STATUS_AUDIT_SEQ.NEXTVAL;
      END;';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
    WHEN editionable_error THEN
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
/
Exit;