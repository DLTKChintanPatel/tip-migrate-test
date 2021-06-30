/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Selva
       date: 06/25/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New Table RSKTYPE_POTENTIALAREAS_OF_IMPACT
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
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
		'CREATE TABLE RSKTYPE_POTENTIALAREAS_OF_IMPACT (
			RSKTYPE_POTENTIALAREAS_OF_IMPACT_PK NUMBER(10,0) NOT NULL,
			RSK_TYPE VARCHAR2(2 char) NOT NULL,
			POTENTIAL_AREAS_OF_IMPACT_NAME VARCHAR2(50 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			CONSTRAINT RSKTYPE_POTENTIALAREAS_OF_IMPACT_PK PRIMARY KEY (RSKTYPE_POTENTIALAREAS_OF_IMPACT_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX RSKTYPE_POTENTIALAREAS_OF_IMPACT001 ON RSKTYPE_POTENTIALAREAS_OF_IMPACT (RSK_TYPE,POTENTIAL_AREAS_OF_IMPACT_NAME,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  RSKTYPE_POTENTIALAREAS_OF_IMPACT_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER RSKTYPE_POTENTIALAREAS_OF_IMPACT_TRG
			BEFORE INSERT ON RSKTYPE_POTENTIALAREAS_OF_IMPACT
			FOR EACH ROW
			 WHEN ((NEW.RSKTYPE_POTENTIALAREAS_OF_IMPACT_PK IS NULL) OR (NEW.RSKTYPE_POTENTIALAREAS_OF_IMPACT_PK < 1)) BEGIN
			  :NEW.RSKTYPE_POTENTIALAREAS_OF_IMPACT_PK := RSKTYPE_POTENTIALAREAS_OF_IMPACT_SEQ.NEXTVAL;
			END;';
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