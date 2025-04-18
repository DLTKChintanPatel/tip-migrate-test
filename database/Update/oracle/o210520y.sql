/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/17/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add FME_TYPE_RPT_TYPE_REL Table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210520y';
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
		'CREATE TABLE FME_TYPE_RPT_TYPE_REL (
			FME_TYPE_RPT_TYPE_REL_PK NUMBER(10,0) NOT NULL,
			FME_TYPE VARCHAR2(2 char) NOT NULL,
			FME_RPT_TYPE VARCHAR2(20 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			CONSTRAINT FME_TYPE_RPT_TYPE_REL_PK PRIMARY KEY (FME_TYPE_RPT_TYPE_REL_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX FME_TYPE_RPT_TYPE_REL001 ON FME_TYPE_RPT_TYPE_REL (FME_TYPE,FME_RPT_TYPE,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  FME_TYPE_RPT_TYPE_REL_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER FME_TYPE_RPT_TYPE_REL_TRG
			BEFORE INSERT ON FME_TYPE_RPT_TYPE_REL
			FOR EACH ROW
			 WHEN ((NEW.FME_TYPE_RPT_TYPE_REL_PK IS NULL) OR (NEW.FME_TYPE_RPT_TYPE_REL_PK < 1)) BEGIN
			  :NEW.FME_TYPE_RPT_TYPE_REL_PK := FME_TYPE_RPT_TYPE_REL_SEQ.NEXTVAL;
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
