/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/27/2020
   versions: 10.0.0.12
      issue: TQ-2345
       desc: Create table (SN_SPEC_INST_REVIEW_HIST) to store acknowledgment of revision change warning in SFE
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
  filename := 'o200427a';
  res := update_begin_step(filename, '10.0.0.12');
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
			'CREATE TABLE SN_SPEC_INST_REVIEW_HIST (
        SN_SPEC_INST_REVIEW_HIST_PK NUMBER(10,0) NOT NULL,
        OPERATION_CODE VARCHAR2(15 CHAR) NOT NULL,
        WORK_ORDER VARCHAR2(50 CHAR) NOT NULL,
        BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
        ACKNOWLEDGED_BY VARCHAR2(8 CHAR) NOT NULL,
        DATE_ACKNOWLEDGED DATE NOT NULL,
        STEP_ORDER NUMBER(10,0) NOT NULL,
        STEP_ORDER_SUB NUMBER(10,0) NOT NULL,
        CONSTRAINT SN_SPEC_INST_REVIEW_HIST_PK PRIMARY KEY (SN_SPEC_INST_REVIEW_HIST_PK)
		  )';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

		BEGIN
			Execute Immediate 'CREATE UNIQUE INDEX SN_SPEC_INST_REVIEW_HIST001 ON SN_SPEC_INST_REVIEW_HIST (STEP_ORDER,STEP_ORDER_SUB,ACKNOWLEDGED_BY,BUSINESS_UNIT,WORK_ORDER,OPERATION_CODE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

		BEGIN
			Execute Immediate 'CREATE SEQUENCE SN_SPEC_INST_REVIEW_HIST_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate
			'CREATE OR REPLACE TRIGGER SN_SPEC_INST_REVIEW_HIST_TRG BEFORE INSERT ON SN_SPEC_INST_REVIEW_HIST FOR EACH ROW WHEN ((NEW.SN_SPEC_INST_REVIEW_HIST_PK IS NULL) OR (NEW.SN_SPEC_INST_REVIEW_HIST_PK < 1)) BEGIN :NEW.SN_SPEC_INST_REVIEW_HIST_PK := SN_SPEC_INST_REVIEW_HIST_SEQ.NEXTVAL; END;';		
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