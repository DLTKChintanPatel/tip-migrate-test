/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/24/2020
   versions: 10.0.0.11
      issue: TQ-1629
       desc: Create Gage agent's additional stage tables
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200324c';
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
			'CREATE TABLE STG_GT_TST_STATION(    
				STG_GT_TST_STATION_PK NUMBER(10,0) NOT NULL, 
				TOOL_NUM VARCHAR2(32 CHAR) NOT NULL, 
				SUB_TOOL_NUM VARCHAR2(32 CHAR) NOT NULL, 
				BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL, 
				WHO_MODIFIED VARCHAR2(8 CHAR), 
				DATE_MODIFIED DATE, 
				REASON_MODIFIED VARCHAR2(1 CHAR), 
				R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL, 
				TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL, 
				ERROR_CODE NUMBER(1,0) NULL,
				ERROR_MSG CLOB NULL,
				HOST_LAST_IMPORT_DATE DATE,
				HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL,
				CONSTRAINT STG_GT_TST_STATION_PK PRIMARY KEY (STG_GT_TST_STATION_PK)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

		BEGIN
			Execute Immediate 'CREATE SEQUENCE STG_GT_TST_STATION_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
		execute immediate
		'CREATE OR REPLACE TRIGGER STG_GT_TST_STATION_TRG BEFORE INSERT ON STG_GT_TST_STATION FOR EACH ROW 
   WHEN ((NEW.STG_GT_TST_STATION_PK IS NULL) OR (NEW.STG_GT_TST_STATION_PK < 1)) BEGIN :NEW.STG_GT_TST_STATION_PK := STG_GT_TST_STATION_SEQ.NEXTVAL; END;';		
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