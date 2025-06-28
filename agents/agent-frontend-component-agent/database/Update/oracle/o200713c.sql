/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/13/2020
   versions: WEB
      issue: TWJ-233
       desc: New Table SFE_WORK_ORDER_GROUPS_HIST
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
  filename := 'o200713c';
  res := update_begin_step(filename, '10.0.0.14');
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
		'CREATE TABLE SFE_WORK_ORDER_GROUPS_HIST (
			SFE_WORK_ORDER_GROUPS_HIST_PK NUMBER(10,0) NOT NULL,
			SFE_WORK_ORDER_GROUPS_PK NUMBER(10,0) NOT NULL,
			GROUP_NUMBER VARCHAR2(20 char) NOT NULL,
			WHO_MODIFIED VARCHAR2(8 char) NOT NULL,
			DATE_MODIFIED date NOT NULL,
			BATCH_NUMBER VARCHAR2(3 char),
			REVISION NUMBER(10,0) NOT NULL,
			GROUP_QUANTITY NUMBER(10,0),
			GROUP_STATUS VARCHAR2(1 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			SNSN NUMBER(10,0) NOT NULL,
			START_LOGIN_ID VARCHAR2(8 char),
		    START_DATE_TIME date,
		    STOP_LOGIN_ID VARCHAR2(8 char),
		    STOP_DATE_TIME date,
			CONSTRAINT SFE_WORK_ORDER_GROUPS_HIST_PK PRIMARY KEY(SFE_WORK_ORDER_GROUPS_HIST_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE SFE_WORK_ORDER_GROUPS_HIST_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

    BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER SFE_WORK_ORDER_GROUPS_HIST_TRG BEFORE INSERT ON SFE_WORK_ORDER_GROUPS_HIST FOR EACH ROW 
		WHEN ((NEW.SFE_WORK_ORDER_GROUPS_HIST_PK IS NULL) OR (NEW.SFE_WORK_ORDER_GROUPS_HIST_PK < 1)) BEGIN :NEW.SFE_WORK_ORDER_GROUPS_HIST_PK := SFE_WORK_ORDER_GROUPS_HIST_SEQ.NEXTVAL; END;';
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