/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/03/2021
   versions: 10.0.0.16
      issue: TWJ-6091
       desc: Create new table GT_ASSET_TO_STOCK_ROOM_REL. Added stock room location in TCM_SETUP, TCM_IVENTORY, TCM_IVENTORY_HIST
			AND TCM_TRANSACTION table.
*/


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
  filename := 'o211203a';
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
		'CREATE TABLE GT_ASSET_TO_STOCK_ROOM_REL (
			GT_ASSET_TO_STOCK_ROOM_REL_PK NUMBER(10,0),
			TOOL_NUM VARCHAR2(32 CHAR) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR)  NOT NULL,
			LOCATION VARCHAR2(25 CHAR)  NOT NULL,
			GTYPE VARCHAR2(4 CHAR) NOT NULL,
			STOCK_ROOM VARCHAR2(2 CHAR) NOT NULL,
			CONSTRAINT GT_ASSET_TO_STOCK_ROOM_REL_PK PRIMARY KEY (GT_ASSET_TO_STOCK_ROOM_REL_PK)
		)';
	  Execute Immediate 'CREATE UNIQUE INDEX GT_ASSET_TO_STOCK_ROOM_REL001 ON GT_ASSET_TO_STOCK_ROOM_REL (TOOL_NUM, BUSINESS_UNIT, LOCATION, GTYPE, STOCK_ROOM)';
	  
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE GT_ASSET_TO_STOCK_ROOM_REL_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	BEGIN
	  Execute Immediate 'CREATE OR REPLACE TRIGGER GT_ASSET_TO_STOCK_ROOM_REL_TRG BEFORE INSERT ON GT_ASSET_TO_STOCK_ROOM_REL FOR EACH ROW 
		WHEN ((NEW.GT_ASSET_TO_STOCK_ROOM_REL_PK IS NULL) OR (NEW.GT_ASSET_TO_STOCK_ROOM_REL_PK < 1)) BEGIN :NEW.GT_ASSET_TO_STOCK_ROOM_REL_PK := GT_ASSET_TO_STOCK_ROOM_REL_SEQ.NEXTVAL; END;';
	  EXCEPTION
		WHEN editionable_error THEN NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE GT_MASTER  ADD USE_ASSET_STOCK_LOC_REL VARCHAR2(1 CHAR) DEFAULT ''F''';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_SETUP ADD STOCK_ROOM_LOCATION VARCHAR2(25 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_SETUP ADD STOCK_ROOM_LOCATION_VALIDATE VARCHAR2(1 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD STOCK_ROOM_LOCATION VARCHAR2(25 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD STOCK_ROOM_LOCATION VARCHAR2(25 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_TRANSACTION ADD STOCK_ROOM_LOCATION VARCHAR2(25 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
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