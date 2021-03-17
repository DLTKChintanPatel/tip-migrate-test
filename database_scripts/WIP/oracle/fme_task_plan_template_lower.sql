/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/10/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: New process Table FME_TASK_PLAN_TEMPLATE_LOWER
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'fme_task_plan_template_lower';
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
		'CREATE TABLE FME_TASK_PLAN_TEMPLATE_LOWER (
      TEMPLATE_LLSN NUMBER(10,0) NOT NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
      ITEM VARCHAR2(255 CHAR) NULL,
      FUNCTIONS VARCHAR2(255 CHAR) NULL,
      REQUIREMENTS VARCHAR2(255 CHAR) NULL,
      TEMPLATE_ULSN NUMBER(10,0) NOT NULL,
      WHO_MODIFIED VARCHAR2(8 CHAR) NULL,
      DATE_MODIFIED DATE NULL,
      TASK_SEQUENCE NUMBER(10,0) NULL,
      ASSIGN_TO VARCHAR2(8 CHAR) NULL';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE UNIQUE INDEX "FME_TASK_PLAN_TEMPLATE_LOWER_PK" ON "FME_TASK_PLAN_TEMPLATE_LOWER" ( "TEMPLATE_LLSN" , "BUSINESS_UNIT"  )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	
	BEGIN
	  Execute Immediate 'CREATE SEQUENCE FME_RECORD_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER FME_RECORD_TRG BEFORE INSERT ON FME_RECORD FOR EACH ROW 
		WHEN ((NEW.FME_RECORD_PK IS NULL) OR (NEW.FME_RECORD_PK < 1)) BEGIN :NEW.FME_RECORD_PK := FME_RECORD_SEQ.NEXTVAL; END;';
	EXCEPTION
	  WHEN object_exists THEN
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
