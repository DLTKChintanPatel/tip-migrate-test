/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Asik Gazi
   date: 01/14/2026
   versions: 10.20
   issue: Data truncation when unchecking default query checkbox
   desc: Increase CONDITIONS column size to CLOB to prevent truncation errors
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  v_data_type VARCHAR2(30);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o260114a';
  res := update_begin_step(filename, '10.20');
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

	  -- Check current data type of CONDITIONS column
	  BEGIN
	    SELECT data_type INTO v_data_type
	    FROM user_tab_columns
	    WHERE table_name = 'Q_SAVED_QUERY'
	    AND column_name = 'CONDITIONS';

	    IF v_data_type != 'CLOB' THEN
	      dbms_output.put_line('Altering Q_SAVED_QUERY.CONDITIONS column to CLOB');

	      -- Oracle doesn't allow direct conversion from VARCHAR2 to CLOB
	      -- We need to add a new column, copy data, drop old column, and rename
	      BEGIN
	        Execute Immediate 'ALTER TABLE Q_SAVED_QUERY ADD CONDITIONS_TEMP CLOB';
	      EXCEPTION
	        WHEN column_exists THEN
	          dbms_output.put_line('CONDITIONS_TEMP column already exists, dropping it');
	          Execute Immediate 'ALTER TABLE Q_SAVED_QUERY DROP COLUMN CONDITIONS_TEMP';
	          Execute Immediate 'ALTER TABLE Q_SAVED_QUERY ADD CONDITIONS_TEMP CLOB';
	      END;

	      -- Copy data from old column to new column
	      Execute Immediate 'UPDATE Q_SAVED_QUERY SET CONDITIONS_TEMP = CONDITIONS';
	      commit;

	      -- Drop old column
	      Execute Immediate 'ALTER TABLE Q_SAVED_QUERY DROP COLUMN CONDITIONS';

	      -- Rename new column to original name
	      Execute Immediate 'ALTER TABLE Q_SAVED_QUERY RENAME COLUMN CONDITIONS_TEMP TO CONDITIONS';

	      dbms_output.put_line('Successfully converted Q_SAVED_QUERY.CONDITIONS to CLOB');
	    ELSE
	      dbms_output.put_line('Q_SAVED_QUERY.CONDITIONS column is already CLOB');
	    END IF;
	  EXCEPTION
	    WHEN NO_DATA_FOUND THEN
	      dbms_output.put_line('CONDITIONS column not found in Q_SAVED_QUERY table');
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
