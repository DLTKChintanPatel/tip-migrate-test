/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table G_VENDOR_HIST
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210616a';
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
		'CREATE TABLE G_VENDOR_HIST
    (
      V_NUMBER VARCHAR2(30 CHAR) NOT NULL,
      V_NAME VARCHAR2(80 CHAR) NULL,
      V_STATUS VARCHAR2(3 CHAR) NOT NULL,
      V_LAST_REC DATE NULL,
      V_BUSS_CODE VARCHAR2(3 CHAR) NULL,
      V_LABOR_TYPE VARCHAR2(3 CHAR) NULL,
      V_QUALITY_RATE VARCHAR2(3 CHAR) NULL,
      V_DELIVER_RATE VARCHAR2(3 CHAR) NULL,
      V_PRICE_RATE VARCHAR2(3 CHAR) NULL,
      V_OTHER_RATE VARCHAR2(3 CHAR) NULL,
      V_OVERALL NUMBER(12,2) NULL,
      V_OVERALL3 NUMBER(12,2) NULL,
      V_OVERALL12 NUMBER(12,2) NULL,
      V_QUALITY NUMBER(12,2) NULL,
      V_QUALITY3 NUMBER(12,2) NULL,
      V_QUALITY12 NUMBER(12,2) NULL,
      V_PERCENT_GOAL NUMBER(12,2) NULL,
      V_NUMBER_GOAL NUMBER(12,2) NULL,
      V_TYPE VARCHAR2(25 CHAR) NULL,
      SUPPLIER_MTSN NUMBER(10,0) NULL,
      DOCK_DATE DATE NULL,
      R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
      RATEMONTH NUMBER(10,0) NULL,
      RATEYEAR NUMBER(10,0) NULL,
      V_BUSS_TYPE VARCHAR2(4 CHAR) NULL,
      ACTIVITY VARCHAR2(1 CHAR) NULL,
      V_OVERALL6 NUMBER(12,2) NULL,
      V_QUALITY6 NUMBER(12,2) NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
      SR_CATEGORY VARCHAR2(30 CHAR) NOT NULL,
      PO_YR_TO_DATE_AMT NUMBER(15,4) NULL,
      PYMNT_YR_TO_DATE_AMT NUMBER(15,4) NULL,
      PREVS_YR_PO_TOTAL_AMT NUMBER(15,4) NULL,
      SUPPLIER_STATUS VARCHAR2(20 CHAR) NOT NULL,
      APPLIES_TO_FRACAS VARCHAR2(1 CHAR) NOT NULL,
      PARENT_V_NUMBER VARCHAR2(30 CHAR) NULL,
      ISSUING_AGENCY_CODE VARCHAR2(3 CHAR) NULL,
      ENTERPRISE_IDENTIFIER VARCHAR2(10 CHAR) NULL,
      FROM_HOST VARCHAR2(1 CHAR) NOT NULL,
      HOST_MRP_TYPE VARCHAR2(12 CHAR) NULL,
      HOST_ORGANIZATION VARCHAR2(10 CHAR) NULL,
      HOST_LAST_IMPORT_DATE DATE NULL,
      DATE_LAST_LOGIN DATE NULL,
      TOOL_MFG_ONLY VARCHAR2(1 CHAR) NOT NULL,
      G_VENDOR_PK NUMBER(10,0) NOT NULL,
      SUBTIER_TYPE VARCHAR2(1 CHAR) DEFAULT ''P'' NOT NULL,
      RI_ACTIVITY VARCHAR2(1 CHAR) NULL,
      PO_ACTIVITY VARCHAR2(1 CHAR) NULL,
      NC_ACTIVITY VARCHAR2(1 CHAR) NULL,
      G_VENDOR_HIST_PK NUMBER(10,0) NOT NULL,
      SUPPLIER_REVISION NUMBER(10,0) NOT NULL,
      DATE_MODIFIED DATE NULL,
      WHO_MODIFIED VARCHAR2(8 CHAR) NULL,
      CONSTRAINT G_VENDOR_HIST_PK PRIMARY KEY (G_VENDOR_HIST_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE UNIQUE INDEX G_VENDOR_HIST001 ON G_VENDOR_HIST (V_NUMBER ASC, BUSINESS_UNIT ASC, SUPPLIER_REVISION DESC)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	
	BEGIN
	  Execute Immediate 'CREATE SEQUENCE G_VENDOR_HIST_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER G_VENDOR_HIST_TRG
      BEFORE INSERT ON G_VENDOR_HIST
      FOR EACH ROW 
       WHEN ((NEW.G_VENDOR_HIST_PK IS NULL) OR (NEW.G_VENDOR_HIST_PK < 1)) BEGIN
        :NEW.G_VENDOR_HIST_PK := G_VENDOR_HIST_SEQ.NEXTVAL;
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