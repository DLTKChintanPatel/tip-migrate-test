/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/29/2020
   versions: WEB
      issue: TWJ-92
       desc: New Table SN_ASSET_CUSTOM_DATA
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
  filename := 'o200729f';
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
		'CREATE TABLE SN_ASSET_CUSTOM_DATA (
			SN_ASSET_CUSTOM_DATA_PK NUMBER(10,0) NOT NULL,
			SN_CUSTOM_DATA_PK NUMBER(10,0) NOT NULL,
			GROUP_NO NUMBER(10,0) NOT NULL,
		    ASSET_VALUE VARCHAR2(80 char),
			CONSTRAINT SN_ASSET_CUSTOM_DATA_PK PRIMARY KEY(SN_ASSET_CUSTOM_DATA_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX SN_ASSET_CUSTOM_DATA001 ON SN_ASSET_CUSTOM_DATA (SN_CUSTOM_DATA_PK, GROUP_NO)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE SN_ASSET_CUSTOM_DATA_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER SN_ASSET_CUSTOM_DATA_TRG BEFORE INSERT ON SN_ASSET_CUSTOM_DATA FOR EACH ROW 
		WHEN ((NEW.SN_ASSET_CUSTOM_DATA_PK IS NULL) OR (NEW.SN_ASSET_CUSTOM_DATA_PK < 1)) BEGIN :NEW.SN_ASSET_CUSTOM_DATA_PK := SN_ASSET_CUSTOM_DATA_SEQ.NEXTVAL; END;';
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