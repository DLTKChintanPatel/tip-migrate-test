/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/11/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add FME_CRIT_ATTACH table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210520e';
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
		'CREATE TABLE FME_CRIT_ATTACH (
      AT_SN NUMBER(10,0) NOT NULL,
      AT_REV NUMBER(10,0) NOT NULL,
      FILENAME VARCHAR2(255 CHAR) NULL,
      STORE_FILE VARCHAR2(1 CHAR) NOT NULL,
      ATTACHMENT BLOB,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      STORE_DOC VARCHAR2(1 CHAR) NOT NULL,
      DMSN NUMBER(10,0) NULL,
      PROPRIETARY VARCHAR2(1 CHAR) NOT NULL,
      DMSN_BUSINESS_UNIT VARCHAR2(3 CHAR) NULL,
      FME_CRIT_ATTACH_PK NUMBER(10,0) NOT NULL,
      DOC_REV VARCHAR2(5 CHAR) NULL,
      DOC_VIEWED VARCHAR2(1 CHAR) NOT NULL,
	  PAGE NUMBER(10,0) NULL,
      CONSTRAINT FME_CRIT_ATTACH_PK PRIMARY KEY (FME_CRIT_ATTACH_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	BEGIN
	  Execute Immediate
		'CREATE  UNIQUE INDEX FME_CRIT_ATTACH001 ON FME_CRIT_ATTACH (  AT_SN , AT_REV , BUSINESS_UNIT )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE FME_CRIT_ATTACH_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER FME_CRIT_ATTACH_TRG BEFORE INSERT ON FME_CRIT_ATTACH FOR EACH ROW 
		WHEN ((NEW.FME_CRIT_ATTACH_PK IS NULL) OR (NEW.FME_CRIT_ATTACH_PK < 1)) BEGIN :NEW.FME_CRIT_ATTACH_PK := FME_CRIT_ATTACH_SEQ.NEXTVAL; END;';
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
