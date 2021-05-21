/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/07/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New Table RSK_CUSTOM_DATA
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210519k';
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
	'CREATE TABLE RSK_CUSTOM_DATA (
		RSK_CUSTOM_DATA_PK NUMBER(10,0) NOT NULL,
		TEXT_VALUE VARCHAR2(255) NULL,
		NUMBER_VALUE NUMBER(14,4) NULL,
		DATE_VALUE datetime NULL,
		TEXT_MTSN NUMBER(10,0) NOT NULL,
		ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
		START_TIME datetime NULL,
		END_TIME datetime NULL,
		ELAPSED_TIME NUMBER(10,0) NULL,
		WHO_MODIFIED VARCHAR2(8) NULL,
		DATE_MODIFIED datetime NULL,
		REVISION NUMBER(10,0) NOT NULL,
		RSKSN NUMBER(10,0) NOT NULL,
		SCREEN_NAME VARCHAR2(80) NOT NULL,
		G_UI_ELEMENTS_FK NUMBER(10,0) NOT NULL,
		ELEMENT_ID NUMBER(10,0) NOT NULL,
		BUSINESS_UNIT VARCHAR2(3) NOT NULL,
		CONSTRAINT RSK_CUSTOM_DATA_PK PRIMARY KEY (RSK_CUSTOM_DATA_PK)
        )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE  UNIQUE INDEX RSK_CUSTOM_DATA001 ON RSK_CUSTOM_DATA (RSK_TYPE,GROUP_ID,LOCATE_CODE,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;


	BEGIN
	  Execute Immediate 'CREATE SEQUENCE RSK_CUSTOM_DATA_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER RSK_CUSTOM_DATA_TRG BEFORE INSERT ON RSK_CUSTOM_DATA FOR EACH ROW
		WHEN ((NEW.RSK_CUSTOM_DATA_PK IS NULL) OR (NEW.RSK_CUSTOM_DATA_PK < 1)) BEGIN :NEW.RSK_CUSTOM_DATA_PK := RSK_CUSTOM_DATA_SEQ.NEXTVAL; END;';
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