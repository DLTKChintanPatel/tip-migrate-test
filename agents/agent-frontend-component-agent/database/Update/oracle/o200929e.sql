/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 29/09/2020
   versions: 10.0.0.15
      issue: TWJ-1838
       desc: New Table G_CATEGORY and migrate all CA_CATEGORY into G_CATGROY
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
  filename := 'o200929e';
  res := update_begin_step(filename, '10.0.0.15');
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
			'CREATE TABLE G_CATEGORY (
		G_CATEGORY_PK NUMBER(10,0) NOT NULL,
		CATEGORY VARCHAR2(5 CHAR) NOT NULL,
		CATEGORY_DESC VARCHAR2(40 CHAR) NULL,
		R_STATUS VARCHAR2(1 CHAR) NOT NULL,
		BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
		REVISED_BY VARCHAR2(8 CHAR) NULL,
		DATE_REVISED DATE NULL,
		APPLIES_TO_CA VARCHAR2(1 CHAR) NOT NULL,
		APPLIES_TO_APQ VARCHAR2(1 CHAR) NOT NULL,
		CONSTRAINT G_CATEGORY_PK PRIMARY KEY (G_CATEGORY_PK)
		)';
		EXCEPTION
		WHEN object_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate 'CREATE UNIQUE INDEX G_CATEGORY01 ON G_CATEGORY ( CATEGORY, BUSINESS_UNIT) ';
		EXCEPTION
		WHEN object_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate 'CREATE SEQUENCE G_CATEGORY_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		WHEN object_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'CREATE OR REPLACE TRIGGER G_CATEGORY_TRG BEFORE INSERT ON G_CATEGORY FOR EACH ROW 
			WHEN ((NEW.G_CATEGORY_PK IS NULL) OR (NEW.G_CATEGORY_PK < 1)) BEGIN :NEW.G_CATEGORY_PK := G_CATEGORY_SEQ.NEXTVAL; END;';
		EXCEPTION
		WHEN object_exists THEN
			NULL;
		WHEN editionable_error THEN 
			NULL;
		END;

		BEGIN
		Execute Immediate
			'INSERT INTO G_CATEGORY (CATEGORY, CATEGORY_DESC, R_STATUS, BUSINESS_UNIT, REVISED_BY, DATE_REVISED, APPLIES_TO_CA, APPLIES_TO_APQ)
		SELECT CA_CATEGORY, CA_CATEGORY_DESC, R_STATUS, BUSINESS_UNIT, REVISED_BY, DATE_REVISED, ''T'' as APPLIES_TO_CA, ''F'' as APPLIES_TO_APQ FROM CA_CATEGORY';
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