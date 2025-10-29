/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/27/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New table RSK_POT_AREA_OF_IMPACT
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210727e';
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
		'CREATE TABLE RSK_POT_AREA_OF_IMPACT (
            RSK_POT_AREA_OF_IMPACT_PK NUMBER(10, 0) NOT NULL,
            POT_AREA_OF_IMPACT_NAME VARCHAR2(50 CHAR) NOT NULL,
	        R_STATUS VARCHAR2(1 CHAR) NOT NULL,
	        BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
	        REVISED_BY VARCHAR2(8 CHAR) NULL,
	        DATE_REVISED DATE NULL,
	        CONSTRAINT RSK_POT_AREA_OF_IMPACT_PK PRIMARY KEY (RSK_POT_AREA_OF_IMPACT_PK)
	    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE UNIQUE INDEX RSK_POT_AREA_OF_IMPACT001 ON RSK_POT_AREA_OF_IMPACT (POT_AREA_OF_IMPACT_NAME, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;


	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  "RSK_POT_AREA_OF_IMPACT_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER "RSK_POT_AREA_OF_IMPACT_TRG"
      BEFORE INSERT ON RSK_POT_AREA_OF_IMPACT
      FOR EACH ROW
       WHEN ((NEW.RSK_POT_AREA_OF_IMPACT_PK IS NULL) OR (NEW.RSK_POT_AREA_OF_IMPACT_PK < 1)) BEGIN
        :NEW.RSK_POT_AREA_OF_IMPACT_PK := RSK_POT_AREA_OF_IMPACT_SEQ.NEXTVAL;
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
