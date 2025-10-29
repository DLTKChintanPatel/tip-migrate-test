/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table G_VENDOR_SURVEY_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210616j';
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
		'CREATE TABLE G_VENDOR_SURVEY_HIST
    (
      SUPPLIER VARCHAR2(30 CHAR) NOT NULL,
      SITE_CODE VARCHAR2(15 CHAR) NOT NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      SURVEY_LAST DATE NULL,
      SURVEY_NEXT DATE NULL,
      SURVEY_TYPE VARCHAR2(10 CHAR) NULL,
      SURVEY_REQ VARCHAR2(1 CHAR) NULL,
      SURVEY_BY VARCHAR2(80 CHAR) NULL,
      S_FOLLOW_DUE DATE NULL,
      S_FOLLOW_DONE DATE NULL,
      APP_CLASS VARCHAR2(10 CHAR) NULL,
      CERTIFICATION_FLAG VARCHAR2(1 CHAR) NOT NULL,
      AMSN NUMBER(10,0) NULL,
      PCNT_MAX_WEIGHTED NUMBER(7,1) NULL,
      PCNT_PASSED NUMBER(7,1) NULL,
      SURVEY_MTSN NUMBER(10,0) NULL,
      ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
      SKIP_LOT_USE_SUPPLIER VARCHAR2(1 CHAR) NOT NULL,
      R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
      SUPPLIER_REVISION NUMBER(10,0) NOT NULL,
      G_VENDOR_SURVEY_PK NUMBER(10,0) NOT NULL,
      G_VENDOR_SURVEY_HIST_PK NUMBER(10,0) NOT NULL,
      CONSTRAINT G_VENDOR_SURVEY_HIST_PK PRIMARY KEY (G_VENDOR_SURVEY_HIST_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE INDEX G_VENDOR_SURVEY_HIST001 ON G_VENDOR_SURVEY_HIST (SUPPLIER, SITE_CODE, BUSINESS_UNIT, G_VENDOR_SURVEY_PK, SUPPLIER_REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	
	BEGIN
	  Execute Immediate 'CREATE SEQUENCE G_VENDOR_SURVEY_HIST_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER G_VENDOR_SURVEY_HIST_TRG
      BEFORE INSERT ON G_VENDOR_SURVEY_HIST
      FOR EACH ROW 
       WHEN ((NEW.G_VENDOR_SURVEY_HIST_PK IS NULL) OR (NEW.G_VENDOR_SURVEY_HIST_PK < 1)) BEGIN
        :NEW.G_VENDOR_SURVEY_HIST_PK := G_VENDOR_SURVEY_HIST_SEQ.NEXTVAL;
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