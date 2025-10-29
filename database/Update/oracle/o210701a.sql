/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date:07/01/2021
   versions: 10.0.0.16
      issue: TWJ-2332
       desc: New Table IM_CUSTOM_DATA
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210701a';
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
		'CREATE TABLE IM_CUSTOM_DATA (
			TEXT_VALUE VARCHAR2(255 CHAR),
			NUMBER_VALUE NUMBER(14,4),
			DATE_VALUE DATE,
			TEXT_MTSN NUMBER(10,0) NOT NULL,
			ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
			START_TIME DATE,
			END_TIME DATE,
			ELAPSED_TIME NUMBER(10,0),
			WHO_MODIFIED VARCHAR2(8 CHAR),
			DATE_MODIFIED DATE,
			REVISION NUMBER(10,0) NOT NULL,
			G_ITEM_MASTER_PK NUMBER(10,0) NOT NULL,
			SCREEN_NAME VARCHAR2(80 CHAR) NOT NULL,
			G_UI_ELEMENTS_FK NUMBER(10,0) NOT NULL,
			ELEMENT_ID NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			IM_CUSTOM_DATA_PK NUMBER(10,0) NOT NULL,
			CONSTRAINT IM_CUSTOM_DATA_PK PRIMARY KEY (IM_CUSTOM_DATA_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  "IM_CUSTOM_DATA_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER IM_CUSTOM_DATA_TRG
			BEFORE INSERT ON IM_CUSTOM_DATA
			FOR EACH ROW
			 WHEN ((NEW.IM_CUSTOM_DATA_PK IS NULL) OR (NEW.IM_CUSTOM_DATA_PK < 1)) BEGIN
			  :NEW.IM_CUSTOM_DATA_PK := IM_CUSTOM_DATA_SEQ.NEXTVAL;
			END;';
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