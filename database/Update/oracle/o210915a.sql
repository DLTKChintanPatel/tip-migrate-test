/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/15/2021
   versions: 10.0.0.16
      issue: TWJ-5652
      desc: Create new table G_EXPORT_IMPORT_LOG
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
  filename := 'o210915a';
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
			'CREATE TABLE G_EXPORT_IMPORT_LOG (
        LOG_DATE DATE NOT NULL,
        LOG_TRACE VARCHAR2(255 CHAR) NOT NULL,
			  LOG_LEVEL NUMBER(1,0) NOT NULL,
        G_EXPORT_IMPORT_LOG_PK NUMBER(10,0) NOT NULL,
			  BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
        CONSTRAINT G_EXPORT_IMPORT_LOG_PK PRIMARY KEY (G_EXPORT_IMPORT_LOG_PK)
      )';
			EXCEPTION
			  WHEN object_exists THEN
				NULL;
		END;

    BEGIN
      Execute Immediate
      'CREATE INDEX G_EXPORT_IMPORT_LOG001 ON G_EXPORT_IMPORT_LOG ( BUSINESS_UNIT , LOG_DATE DESC , G_EXPORT_IMPORT_LOG_PK DESC )';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
    
    BEGIN
      Execute Immediate 'CREATE SEQUENCE G_EXPORT_IMPORT_LOG_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
    
    BEGIN
      Execute Immediate
      'CREATE OR REPLACE TRIGGER G_EXPORT_IMPORT_LOG_TRG BEFORE INSERT ON G_EXPORT_IMPORT_LOG FOR EACH ROW 
      WHEN ((NEW.G_EXPORT_IMPORT_LOG_PK IS NULL) OR (NEW.G_EXPORT_IMPORT_LOG_PK < 1)) BEGIN :NEW.G_EXPORT_IMPORT_LOG_PK := G_EXPORT_IMPORT_LOG_SEQ.NEXTVAL; END;';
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
