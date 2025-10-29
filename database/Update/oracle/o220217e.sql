/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/17/2022
   versions: 10.0.0.17
      issue: TWJ-6079
       desc: Create script for ACTION_ITEM table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o220217e';
  res := update_begin_step(filename, '10.0.0.17');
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
            'CREATE TABLE ACTION_ITEM (
                ACTION_ITEM_PK NUMBER(10,0) NOT NULL,
                ACTION_ITEM_NUMBER NUMBER(10, 0) NOT NULL,
                OPERATION_CODE VARCHAR2(15 CHAR) NOT NULL,
                STEP_ORDER_SUB NUMBER(10, 0) NOT NULL,
                STEP_ORDER NUMBER(10, 0) NOT NULL,
                WORK_ORDER VARCHAR2(50 CHAR) NOT NULL,
                BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
                STATUS VARCHAR2(5 CHAR) NOT NULL,
                REVISION NUMBER(10, 0) NOT NULL,
                REVISED_BY VARCHAR2(8 CHAR) NOT NULL,
                DATE_CREATED DATE NOT NULL,
                DATE_REVISED DATE NOT NULL,
                AUTHOR VARCHAR2(8 CHAR) NOT NULL,
                ACTION_ITEM_MTSN NUMBER(10, 0),
                ACTION_ITEM_ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
                RESOLUTION_MTSN NUMBER(10, 0),
                RESOLUTION_ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
                R_STATUS VARCHAR2(1 CHAR) NOT NULL,
                SUMMARY CLOB,
                DATE_RESOLVED DATE,
                RESOLVED_BY VARCHAR2(8 CHAR),
                PROJECT VARCHAR2(50 CHAR),
                CONTRACT VARCHAR2(130 CHAR),
                CATEGORY VARCHAR2(30 CHAR),
                ASSIGNED_TO VARCHAR2(8 CHAR),
                CONSTRAINT ACTION_ITEM_PK PRIMARY KEY (ACTION_ITEM_PK)
            )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'CREATE UNIQUE INDEX ACTION_ITEM001 ON ACTION_ITEM (ACTION_ITEM_NUMBER, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'CREATE INDEX ACTION_ITEM002 ON ACTION_ITEM (WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'CREATE INDEX ACTION_ITEM003 ON ACTION_ITEM (WORK_ORDER, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'CREATE SEQUENCE ACTION_ITEM_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate
            'CREATE OR REPLACE TRIGGER ACTION_ITEM_TRG
                BEFORE INSERT ON ACTION_ITEM
                FOR EACH ROW
                WHEN ((NEW.ACTION_ITEM_PK IS NULL) OR (NEW.ACTION_ITEM_PK < 1)) BEGIN
                :NEW.ACTION_ITEM_PK := ACTION_ITEM_SEQ.NEXTVAL;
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