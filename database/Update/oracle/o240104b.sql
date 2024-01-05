/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/04/2023
   versions: 10.18
   issue: 2060846
   desc: Add STORAGE_LIFE_DAYS, HANDLING_LIFE_MINUTES and HANDLING_LIFE_WARNING_MINUTES in G_ITEM_MASTER_EXT
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o240104b';
  res := update_begin_step(filename, '10.18');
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
		Execute Immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD STORAGE_LIFE_DAYES NUMBER(10,0) DEFAULT 0 NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD HANDLING_LIFE_MINUTES NUMBER(10,0) NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD HANDLING_LIFE_WARNING_MINUTES NUMBER(10,0) NULL';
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
