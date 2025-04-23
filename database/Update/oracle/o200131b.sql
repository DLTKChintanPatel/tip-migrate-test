/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/30/2020
      issue: TQ-2013
       desc: new stating table for Receiver Dates subagent
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200131b';
  res := update_begin_step(filename, '10.0.0.10');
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
	  'CREATE TABLE STG_RECEIVER_DATES (
	   STG_RECEIVER_DATES_ID NUMBER(10,0)  NOT NULL,
	   RECEIVER_NUM VARCHAR2(50 CHAR) NOT NULL,
	   BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
	   DATE_ORG_PROMISED DATE,
	   SCHEDULE_DATE DATE,
 	   LOT_QTY NUMBER(14,4),
	   R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
	   ERROR_CODE NUMBER(1,0),
	   ERROR_MSG CLOB,
	   HOST_LAST_IMPORT_DATE DATE,
	   SHIPMENT_NUM NUMBER(10,0) NOT NULL
	   )'; 

	  Execute Immediate
	  'ALTER TABLE STG_RECEIVER_DATES ADD CONSTRAINT STG_RECEIVER_DATES_PK PRIMARY KEY(STG_RECEIVER_DATES_ID)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE STG_RECEIVER_DATES_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 
      BEGIN
		Execute Immediate 
		'CREATE OR REPLACE TRIGGER STG_RECEIVER_DATES_TRG BEFORE INSERT ON STG_RECEIVER_DATES FOR EACH ROW WHEN ((NEW.STG_RECEIVER_DATES_ID IS NULL) OR (NEW.STG_RECEIVER_DATES_ID < 1)) BEGIN :NEW.STG_RECEIVER_DATES_ID := STG_RECEIVER_DATES_SEQ.NEXTVAL; END;';
	  EXCEPTION
        WHEN editionable_error THEN NULL;
	  END;
	EXCEPTION
		WHEN already_exists THEN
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