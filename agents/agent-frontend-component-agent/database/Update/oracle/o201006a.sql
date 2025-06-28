/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/10/2020
   versions: 10.0.0.15
      issue: TWJ-1011
       desc: New Table SR_LETTER_DISTRIBUTION
*/

set serveroutput on;

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o201006a';
  res := update_begin_step(filename, '10.0.0.15');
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
		'CREATE TABLE SR_LETTER_DISTRIBUTION (
		  SR_LETTER_DISTRIBUTION_PK NUMBER(10,0) NOT NULL,
		  DISTRIBUTION_NAME VARCHAR2(20 CHAR) NOT NULL,
		  DISTRIBUTION_DESC VARCHAR2(60 CHAR) NULL,
		  BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
		  R_STATUS VARCHAR2(1 CHAR) NOT NULL,
		  RATE_MONTH VARCHAR2(6 CHAR) NULL,
		  RATE_YEAR VARCHAR2(4 CHAR) NULL,
		  LIMIT_RATING VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
		  INCLUDE_MONTH VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
		  USE_SUPPLIER VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
		  SETUP_TYPE  VARCHAR2(10 CHAR) NULL,
		  REPORT_OPTION VARCHAR2(10 CHAR) NULL,
		  AUTOMATE_DISTRIBUTION VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL,
		  REVISED_BY VARCHAR2(8 CHAR) NOT NULL,
		  DATE_REVISED DATE NOT NULL,
		  SUPPLIER VARCHAR2(30 CHAR) NULL,
		  SITE_CODE VARCHAR2(15 CHAR) NULL,
		  SUPPLIER_TYPE VARCHAR2(25 CHAR) NULL,
		  PRINT_GROUP VARCHAR2(3 CHAR) NULL,
		  MRP_STATUS VARCHAR2(3 CHAR) NULL,
		  SR_CATEGORY VARCHAR2(30 CHAR) NULL,
		  Q_1_MONTH VARCHAR2(20 CHAR) NULL,
		  Q_3_MONTH VARCHAR2(20 CHAR) NULL,
		  Q_6_MONTH VARCHAR2(20 CHAR) NULL,
		  Q_12_MONTH VARCHAR2(20 CHAR) NULL,
		  D_1_MONTH VARCHAR2(20 CHAR) NULL,
		  D_3_MONTH VARCHAR2(20 CHAR) NULL,
		  D_6_MONTH VARCHAR2(20 CHAR) NULL,
		  D_12_MONTH VARCHAR2(20 CHAR) NULL,
		  O_1_MONTH VARCHAR2(20 CHAR) NULL,
		  O_3_MONTH VARCHAR2(20 CHAR) NULL,
		  O_6_MONTH VARCHAR2(20 CHAR) NULL,
		  O_12_MONTH VARCHAR2(20 CHAR) NULL,
		  CONSTRAINT SR_LETTER_DISTRIBUTION_PK PRIMARY KEY (SR_LETTER_DISTRIBUTION_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE SR_LETTER_DISTRIBUTION_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

  BEGIN
	  Execute Immediate 'CREATE OR REPLACE TRIGGER SR_LETTER_DISTRIBUTION_TRG BEFORE INSERT ON SR_LETTER_DISTRIBUTION FOR EACH ROW WHEN ((NEW.SR_LETTER_DISTRIBUTION_PK IS NULL) OR (NEW.SR_LETTER_DISTRIBUTION_PK < 1)) BEGIN :NEW.SR_LETTER_DISTRIBUTION_PK := SR_LETTER_DISTRIBUTION_SEQ.NEXTVAL; END;';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
      WHEN editionable_error THEN 
	    NULL;
	END;

  BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX SR_LETTER_DISTRIBUTION001 ON SR_LETTER_DISTRIBUTION ( DISTRIBUTION_NAME, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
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