/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 01/01/2024
   versions: 10.18
      issue: 1917754
       desc: Update template for 'text' Operation group in Q_OPERATION Table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;  
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -00942);
	
BEGIN
	filename := 'o240101a';
	res := update_begin_step(filename, '10.18');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------

    BEGIN
      Execute Immediate
        'update Q_OPERATION set TEMPLATE = ''(trim(col) is not null)'' where Q_OP_GROUP_NAME = ''text'' and DISPLAY_KEY = ''WHICH_IS_NOT_BLANK''';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
    END;

    BEGIN
      Execute Immediate
        'update Q_OPERATION set TEMPLATE = ''(trim(col) is null)'' where Q_OP_GROUP_NAME = ''text'' and DISPLAY_KEY = ''WHICH_IS_BLANK''';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
    END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		COMMIT;
	END;
	
	END IF;
END;

/
EXIT;