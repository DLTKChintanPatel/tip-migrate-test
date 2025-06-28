/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/17/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: New Table FME_SUBSCRIPTION_RELATION
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210520s';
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
		'CREATE TABLE FME_SUBSCRIPTION_RELATION (
      FMESN NUMBER(10,0) NOT NULL,
      LOGINID VARCHAR2(8 CHAR) NOT NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      DATE_MODIFIED DATE NULL,
      WHO_MODIFIED VARCHAR2(8 CHAR) NULL,
      SUBSCRIPTION_IDENT VARCHAR2(2 CHAR) NULL,
      FME_SUBSCRIPTION_RELATION_PK NUMBER(10,0) NOT NULL,
      CONSTRAINT FME_SUBSCRIPTION_RELATION_PK PRIMARY KEY (FME_SUBSCRIPTION_RELATION_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE UNIQUE INDEX FME_SUBSCRIPTION_RELATION001 ON FME_SUBSCRIPTION_RELATION (  FMESN  , LOGINID  , BUSINESS_UNIT  )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE FME_SUBSCRIPTION_RELATION_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER FME_SUBSCRIPTION_RELATION_TRG BEFORE INSERT ON FME_SUBSCRIPTION_RELATION FOR EACH ROW 
		WHEN ((NEW.FME_SUBSCRIPTION_RELATION_PK IS NULL) OR (NEW.FME_SUBSCRIPTION_RELATION_PK < 1)) BEGIN :NEW.FME_SUBSCRIPTION_RELATION_PK := FME_SUBSCRIPTION_RELATION_SEQ.NEXTVAL; END;';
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
