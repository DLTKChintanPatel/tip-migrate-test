/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Dhaivat
       date: 03/06/2020
   versions: 7.10
      issue: 38940
       desc: Add new columns in G_ITEM_MASTER_EXT, TCM_INVENTORY, TCM_INVENTORY_HIST tables.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200311a';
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
	  Execute Immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD LIFE_LIMIT_DAYS NUMBER(10,0) DEFAULT 0';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD LIFE_LIMIT_DAYS NUMBER(10,0) DEFAULT 0';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD LIFE_LIMIT_EXP_DATE DATE';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD LIFE_LIMIT_DAYS NUMBER(10,0) DEFAULT 0';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD LIFE_LIMIT_EXP_DATE DATE';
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