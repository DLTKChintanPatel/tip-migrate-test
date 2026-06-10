/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Claude Code Assistant
   date: 02/12/2026
   versions: 10.19.10
   issue: Bug 2550183 - Asset requirement on operation code showing additional requirements after modifying the operation code
   desc: Add PLAN_NUMBER and PLAN_REVISION columns to OP_CRIT_REQ_TOOLS table to filter asset requirements by plan
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  v_column_exists NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o260212a';
  res := update_begin_step(filename, '10.19.10');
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

	  -- Add PLAN_NUMBER column if it doesn't exist
	  BEGIN
	    SELECT COUNT(*) INTO v_column_exists
	    FROM user_tab_columns
	    WHERE table_name = 'OP_CRIT_REQ_TOOLS'
	    AND column_name = 'PLAN_NUMBER';

	    IF v_column_exists = 0 THEN
	      dbms_output.put_line('Adding PLAN_NUMBER column to OP_CRIT_REQ_TOOLS');
	      Execute Immediate 'ALTER TABLE OP_CRIT_REQ_TOOLS ADD PLAN_NUMBER NUMBER(10,0) DEFAULT 0 NOT NULL';
	      dbms_output.put_line('Successfully added PLAN_NUMBER column');
	    ELSE
	      dbms_output.put_line('PLAN_NUMBER column already exists in OP_CRIT_REQ_TOOLS');
	    END IF;
	  END;

	  -- Add PLAN_REVISION column if it doesn't exist
	  BEGIN
	    SELECT COUNT(*) INTO v_column_exists
	    FROM user_tab_columns
	    WHERE table_name = 'OP_CRIT_REQ_TOOLS'
	    AND column_name = 'PLAN_REVISION';

	    IF v_column_exists = 0 THEN
	      dbms_output.put_line('Adding PLAN_REVISION column to OP_CRIT_REQ_TOOLS');
	      Execute Immediate 'ALTER TABLE OP_CRIT_REQ_TOOLS ADD PLAN_REVISION NUMBER(10,0) DEFAULT 0 NOT NULL';
	      dbms_output.put_line('Successfully added PLAN_REVISION column');
	    ELSE
	      dbms_output.put_line('PLAN_REVISION column already exists in OP_CRIT_REQ_TOOLS');
	    END IF;
	  END;

	  -- Update index OP_CRIT_REQ_TOOLS001 to include PLAN_NUMBER and PLAN_REVISION
	  BEGIN
	    SELECT COUNT(*) INTO v_column_exists
	    FROM user_indexes
	    WHERE index_name = 'OP_CRIT_REQ_TOOLS001';

	    IF v_column_exists > 0 THEN
	      dbms_output.put_line('Dropping existing index OP_CRIT_REQ_TOOLS001');
	      Execute Immediate 'DROP INDEX OP_CRIT_REQ_TOOLS001';
	    END IF;

	    dbms_output.put_line('Creating new index OP_CRIT_REQ_TOOLS001 with PLAN_NUMBER and PLAN_REVISION');
	    Execute Immediate 'CREATE INDEX OP_CRIT_REQ_TOOLS001 ON OP_CRIT_REQ_TOOLS (BUSINESS_UNIT, OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION)';
	    dbms_output.put_line('Successfully created index OP_CRIT_REQ_TOOLS001');
	  EXCEPTION
	    WHEN OTHERS THEN
	      dbms_output.put_line('Error updating index: ' || SQLERRM);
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
