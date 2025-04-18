/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/09/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add FME_MEMO_TEXT Table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210520k';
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
		'CREATE TABLE FME_MEMO_TEXT (
			MTSN NUMBER(10,0) NOT NULL,
			R_STATUS VARCHAR2(1 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			MEMO_TEXT CLOB,
			FME_MEMO_TEXT_PK NUMBER(10,0) NOT NULL,
			CONSTRAINT FME_MEMO_TEXT_PK PRIMARY KEY (FME_MEMO_TEXT_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX FME_MEMO_TEXT001 ON FME_MEMO_TEXT (MTSN, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  FME_MEMO_TEXT_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER FME_MEMO_TEXT_TRG
			BEFORE INSERT ON FME_MEMO_TEXT
			FOR EACH ROW
			 WHEN ((NEW.FME_MEMO_TEXT_PK IS NULL) OR (NEW.FME_MEMO_TEXT_PK < 1)) BEGIN
			  :NEW.FME_MEMO_TEXT_PK := FME_MEMO_TEXT_SEQ.NEXTVAL;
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
