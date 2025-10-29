

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 09/04/2021
   versions: 10.0.0.16
   issue: TWJ-4332
   desc:  Create new table DATA_SEGMENT_SUP_OVERRIDE and Add new column to G_UI_ELEMENTS table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'm210409a';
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
	  'CREATE TABLE DATA_SEGMENT_SUP_OVERRIDE (
			DATA_SEGMENT_SUP_OVERRIDE_PK NUMBER(10,0)  NOT NULL,
			BATCH_PK NUMBER(10,0) NOT NULL,
			ELEMENT_ID NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR)  NOT NULL,
			ELEMENT_REVISION NUMBER(10,0) NOT NULL,
			OVERRIDE_MTSN NUMBER(10,0) NOT NULL,
			OVERRIDE_ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
			WHO_APPROVED VARCHAR2(8 CHAR)  NOT NULL,
			DATE_APPROVED TIMESTAMP NOT NULL,
			OVERRIDDEN_FOR VARCHAR2(8 CHAR)
		)'; 

	  Execute Immediate
	  'ALTER TABLE DATA_SEGMENT_SUP_OVERRIDE ADD CONSTRAINT DATA_SEGMENT_SUP_OVERRIDE_PK PRIMARY KEY(DATA_SEGMENT_SUP_OVERRIDE_PK)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE DATA_SEGMENT_SUP_OVERRIDE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 
      BEGIN
		Execute Immediate 
		'CREATE OR REPLACE TRIGGER DATA_SEGMENT_SUP_OVERRIDE_TRG BEFORE INSERT ON DATA_SEGMENT_SUP_OVERRIDE FOR EACH ROW WHEN ((NEW.DATA_SEGMENT_SUP_OVERRIDE_PK IS NULL) OR (NEW.DATA_SEGMENT_SUP_OVERRIDE_PK < 1)) BEGIN :NEW.DATA_SEGMENT_SUP_OVERRIDE_PK := DATA_SEGMENT_SUP_OVERRIDE_SEQ.NEXTVAL; END;';
	  EXCEPTION
        WHEN editionable_error THEN NULL;
      END;
	EXCEPTION
		WHEN already_exists THEN NULL;
	END;

	BEGIN
	  Execute Immediate
	  'ALTER TABLE G_UI_ELEMENTS ADD TOLERANCE_VALIDATION VARCHAR2(1 CHAR) DEFAULT ''N'' NOT NULL '; 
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
/

Exit;