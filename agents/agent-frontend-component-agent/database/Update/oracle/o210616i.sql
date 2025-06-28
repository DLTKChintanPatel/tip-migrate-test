/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table SR_VENDOR_RATE_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210616i';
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
		'CREATE TABLE SR_VENDOR_RATE_HIST
    (
      V_NUMBER VARCHAR2(30 CHAR) NOT NULL,
      R_YR NUMBER(10,0) NOT NULL,
      R_MNT NUMBER(10,0) NOT NULL,
      ACTIVITY VARCHAR2(1 CHAR) NULL,
      B_C NUMBER(12,2) NULL,
      L_T NUMBER(12,2) NULL,
      Q_R NUMBER(12,2) NULL,
      D_R NUMBER(12,2) NULL,
      P_R NUMBER(12,2) NULL,
      O_R NUMBER(12,2) NULL,
      QTY_ACC NUMBER(14,4) NULL,
      QTY_REJ NUMBER(14,4) NULL,
      QTY_TOTAL NUMBER(14,4) NULL,
      QTY_PERCENT_ACC NUMBER(12,2) NULL,
      LOT_ACC NUMBER(12,2) NULL,
      LOT_REJ NUMBER(12,2) NULL,
      LOT_PERCENT_ACC NUMBER(12,2) NULL,
      QTY_EARLY NUMBER(14,4) NULL,
      QTY_LATE NUMBER(14,4) NULL,
      PERCENT_EARLY NUMBER(12,2) NULL,
      PERCENT_LATE NUMBER(12,2) NULL,
      RI_DELIVERY NUMBER(12,2) NULL,
      RI_QUALITY NUMBER(12,2) NULL,
      NC_QTY NUMBER(12,2) NULL,
      NC_QTY_PCS NUMBER(14,4) NULL,
      NC_QTY_PROD NUMBER(12,2) NULL,
      NC_QTY_PCS_PROD NUMBER(14,4) NULL,
      NC_RECEIVING NUMBER(12,2) NULL,
      NC_PRODUCTION NUMBER(12,2) NULL,
      CA_LATE_ACTION NUMBER(12,2) NULL,
      CA_LATE_RESPONSE NUMBER(12,2) NULL,
      CA_TOTAL NUMBER(12,2) NULL,
      CA_RATE NUMBER(12,2) NULL,
      Q_OVERALL NUMBER(12,2) NULL,
      Q_3_MONTH NUMBER(12,2) NULL,
      Q_12_MONTH NUMBER(12,2) NULL,
      OVERALL NUMBER(12,2) NULL,
      O_3_MONTH NUMBER(12,2) NULL,
      O_12_MONTH NUMBER(12,2) NULL,
      LOT_EARLY NUMBER(12,2) NULL,
      LOT_LATE NUMBER(12,2) NULL,
      LOT_TOTAL NUMBER(12,2) NULL,
      O_6_MONTH NUMBER(12,2) NULL,
      Q_6_MONTH NUMBER(12,2) NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      CA_PENALTY NUMBER(12,2) NULL,
      SR_CATEGORY VARCHAR2(30 CHAR) NOT NULL,
      SR_CATEGORY_REV NUMBER(10,0) NOT NULL,
      SITE_CODE VARCHAR2(15 CHAR) NULL,
      R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
      SUPPLIER_REVISION NUMBER(10,0) NOT NULL,
      SR_VENDOR_RATE_PK NUMBER(10,0) NOT NULL,
      SR_VENDOR_RATE_HIST_PK NUMBER(10,0) NOT NULL,
      CONSTRAINT SR_VENDOR_RATE_HIST_PK PRIMARY KEY (SR_VENDOR_RATE_HIST_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE INDEX SR_VENDOR_RATE_HIST001 ON SR_VENDOR_RATE_HIST (V_NUMBER, SITE_CODE, BUSINESS_UNIT, SR_VENDOR_RATE_PK, SUPPLIER_REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	
	BEGIN
	  Execute Immediate 'CREATE SEQUENCE SR_VENDOR_RATE_HIST_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER SR_VENDOR_RATE_HIST_TRG
      BEFORE INSERT ON SR_VENDOR_RATE_HIST
      FOR EACH ROW 
       WHEN ((NEW.SR_VENDOR_RATE_HIST_PK IS NULL) OR (NEW.SR_VENDOR_RATE_HIST_PK < 1)) BEGIN
        :NEW.SR_VENDOR_RATE_HIST_PK := SR_VENDOR_RATE_HIST_SEQ.NEXTVAL;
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