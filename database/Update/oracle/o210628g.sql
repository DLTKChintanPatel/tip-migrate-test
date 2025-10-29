/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Selva
       date: 06/25/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New Table RSK_TYPE_POT_AREA_OF_IMPACT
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
  filename := 'o210628g';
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
		'CREATE TABLE RSK_TYPE_POT_AREA_OF_IMPACT (
			RSK_TYPE_POT_AREA_OF_IMPACT_PK NUMBER(10,0) NOT NULL,
			RSK_TYPE VARCHAR2(2 char) NOT NULL,
			POTENTIAL_AREAS_OF_IMPACT_NAME VARCHAR2(50 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			CONSTRAINT RSK_TYPE_POT_AREA_OF_IMPACT_PK PRIMARY KEY (RSK_TYPE_POT_AREA_OF_IMPACT_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX RSK_TYPE_POT_AREA_OF_IMPACT001 ON RSK_TYPE_POT_AREA_OF_IMPACT (RSK_TYPE,POTENTIAL_AREAS_OF_IMPACT_NAME,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  RSK_TYPE_POT_AREA_OF_IMP_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER RSK_TYPE_POT_AREA_OF_IMP_TRG
			BEFORE INSERT ON RSK_TYPE_POT_AREA_OF_IMPACT
			FOR EACH ROW
			 WHEN ((NEW.RSK_TYPE_POT_AREA_OF_IMPACT_PK IS NULL) OR (NEW.RSK_TYPE_POT_AREA_OF_IMPACT_PK < 1)) BEGIN
			  :NEW.RSK_TYPE_POT_AREA_OF_IMPACT_PK := RSK_TYPE_POT_AREA_OF_IMP_SEQ.NEXTVAL;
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