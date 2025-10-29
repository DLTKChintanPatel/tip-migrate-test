/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table SR_STAT_CHANGE_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210616h';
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
		'CREATE TABLE SR_STAT_CHANGE_HIST
    (
      V_NUMBER VARCHAR2(30 CHAR) NOT NULL,
      C_DATETIME DATE NOT NULL,
      LOGINID VARCHAR2(8 CHAR) NULL,
      NEW_STATUS VARCHAR2(3 CHAR) NULL,
      C_REASON VARCHAR2(48 CHAR) NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      SUPPLIER_STATUS VARCHAR2(20 CHAR) NOT NULL,
      SITE_CODE VARCHAR2(15 CHAR) NOT NULL,
      R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
      SUPPLIER_REVISION NUMBER(10,0) NOT NULL,
      SR_STAT_CHANGE_PK NUMBER(10,0) NOT NULL,
      SR_STAT_CHANGE_HIST_PK NUMBER(10,0) NOT NULL,
      CONSTRAINT SR_STAT_CHANGE_HIST_PK PRIMARY KEY (SR_STAT_CHANGE_HIST_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE INDEX SR_STAT_CHANGE_HIST001 ON SR_STAT_CHANGE_HIST (V_NUMBER, SITE_CODE, BUSINESS_UNIT, SR_STAT_CHANGE_PK, SUPPLIER_REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	
	BEGIN
	  Execute Immediate 'CREATE SEQUENCE SR_STAT_CHANGE_HIST_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER SR_STAT_CHANGE_HIST_TRG
      BEFORE INSERT ON SR_STAT_CHANGE_HIST
      FOR EACH ROW 
       WHEN ((NEW.SR_STAT_CHANGE_HIST_PK IS NULL) OR (NEW.SR_STAT_CHANGE_HIST_PK < 1)) BEGIN
        :NEW.SR_STAT_CHANGE_HIST_PK := SR_STAT_CHANGE_HIST_SEQ.NEXTVAL;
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