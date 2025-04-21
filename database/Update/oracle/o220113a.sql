/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/13/2022
   versions: 10.0.0.16
      issue: TWJ-7332
       desc: Create script for GT_INVENTORY_TRANS table (specifically for existing databases created by DBUpdater)
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  index_set_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_set_exist, -1408);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);

BEGIN
  filename := 'o220113a';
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
			execute immediate 
			'CREATE TABLE GT_INVENTORY_TRANS (
          ITEM_NUMBER VARCHAR2(20 CHAR),
          STOCK_ROOM VARCHAR2(2 CHAR),
          GTYPE VARCHAR2(4 CHAR),
          TRANS_QTY NUMBER(10, 0),
          TRANS_DATE DATE,
          TRANS_BY VARCHAR2(8 CHAR),
          WORK_ORDER VARCHAR2(50 CHAR),
          TRANS_STATUS VARCHAR2(1 CHAR),
          UNIT_OF_MEASURE VARCHAR2(4 CHAR),
          BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
          COST NUMBER(15, 4),
          EXTENDED_COST NUMBER(15, 4),
          GT_INVENTORY_TRANS_PK NUMBER(10, 0) NOT NULL,
          COMMENTS_MTSN NUMBER(10, 0),
          CONSTRAINT GT_INVENTORY_TRANS_PK PRIMARY KEY (GT_INVENTORY_TRANS_PK)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE UNIQUE INDEX GT_INVENTORY_TRANS_PK ON GT_INVENTORY_TRANS (GT_INVENTORY_TRANS_PK)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
      WHEN index_set_exist THEN
      NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE INDEX GT_INVENTORYTRANS1 ON GT_INVENTORY_TRANS (ITEM_NUMBER, STOCK_ROOM, GTYPE, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
      WHEN index_set_exist THEN
      NULL;
		END;


    BEGIN
			execute immediate 
      'CREATE SEQUENCE GT_INVENTORY_TRANS_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'DROP TRIGGER GT_INVENTORY_TRANS_TRG';
			EXCEPTION 
				WHEN trigger_does_not_exist THEN NULL;
		END;
		BEGIN
			execute immediate 
      			'CREATE OR REPLACE TRIGGER GT_INVENTORY_TRANS_TRG BEFORE INSERT ON GT_INVENTORY_TRANS FOR EACH ROW WHEN ((NEW.GT_INVENTORY_TRANS_PK IS NULL) OR (NEW.GT_INVENTORY_TRANS_PK < 1)) BEGIN :NEW.GT_INVENTORY_TRANS_PK := GT_INVENTORY_TRANS_SEQ.NEXTVAL; END;';
		EXCEPTION
		  WHEN object_exists THEN NULL;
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