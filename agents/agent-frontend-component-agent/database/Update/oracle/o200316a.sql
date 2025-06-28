/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/16/2020
   versions: 10.0.0.11
      issue: TQ-2209
       desc: Add STG_PERSONNEL_BUM_JOB table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200316a';
  res := update_begin_step(filename, '10.0.0.11');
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
			'CREATE TABLE STG_PERSONNEL_BUM_JOB (
				PERSONNEL_BUM_JOB_ID NUMBER(10,0)  NOT NULL,
				PERSONNEL_ID VARCHAR2(20 CHAR) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
				JOB_CODE VARCHAR2(20 CHAR) NOT NULL,
				R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
				TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
				ERROR_CODE NUMBER(1,0),
				ERROR_MSG CLOB,
				CONSTRAINT STG_PERSONNEL_BUM_JOB_PK PRIMARY KEY (PERSONNEL_BUM_JOB_ID)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			Execute Immediate 'CREATE SEQUENCE STG_PERSONNEL_BUM_JOB_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			Execute Immediate 'CREATE OR REPLACE TRIGGER STG_PERSONNEL_BUM_JOB_TRG
							BEFORE INSERT ON STG_PERSONNEL_BUM_JOB
							FOR EACH ROW 
							WHEN ((NEW.PERSONNEL_BUM_JOB_ID IS NULL) OR (NEW.PERSONNEL_BUM_JOB_ID < 1))
								BEGIN 
									:NEW.PERSONNEL_BUM_JOB_ID := STG_PERSONNEL_BUM_JOB_SEQ.NEXTVAL;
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