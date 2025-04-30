/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
    date: 29/07/2020
    versions: 10.0.0.14
    issue: TWJ-92
    desc: Create Table G_UI_ASSET_SPEC_DATA
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200729c';
  res := update_begin_step(filename, '10.0.0.14');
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
		'CREATE TABLE G_UI_ASSET_SPEC_DATA (
        G_UI_ASSET_SPEC_DATA_PK NUMBER(10, 0) NOT NULL,
        G_UI_CUSTOM_RECORDS_PK NUMBER(10, 0) NOT NULL,
        G_UI_ELEMENTS_ID NUMBER(10, 0) NOT NULL,
        SCREEN_NAME VARCHAR2(80 char) NOT NULL,
        ROW_ID NUMBER(10, 0) NOT NULL,
        GROUP_NO NUMBER(10, 0) NOT NULL,
        ASSET_VALUE VARCHAR2(80 char),
        GROUP_NAME VARCHAR2(80 char) NOT NULL,
        IS_REQUIRED VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
        CONSTRAINT G_UI_ASSET_SPEC_DATA_PK PRIMARY KEY(G_UI_ASSET_SPEC_DATA_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE G_UI_ASSET_SPEC_DATA_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE OR REPLACE TRIGGER G_UI_ASSET_SPEC_DATA_TRG BEFORE INSERT ON G_UI_ASSET_SPEC_DATA FOR EACH ROW WHEN ((NEW.G_UI_ASSET_SPEC_DATA_PK IS NULL) OR (NEW.G_UI_ASSET_SPEC_DATA_PK < 1)) BEGIN :NEW.G_UI_ASSET_SPEC_DATA_PK := G_UI_ASSET_SPEC_DATA_SEQ.NEXTVAL; END;';
	EXCEPTION
		WHEN object_exists THEN NULL;
		WHEN editionable_error THEN NULL;
	END;

  BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX G_UI_ASSET_SPEC_DATA001 ON G_UI_ASSET_SPEC_DATA (G_UI_CUSTOM_RECORDS_PK, G_UI_ELEMENTS_ID, SCREEN_NAME, ROW_ID)';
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