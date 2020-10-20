/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/16/2020
   versions: 10.0.0.15
      issue: TWJ-783
       desc: Add missing columns in Table APQ_TYPE_HIST, modify business unit column length
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  index_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_exists, -1418);
BEGIN
  filename := 'o201016a';
  res := update_begin_step(filename, '10.0.0.15');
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
    Execute Immediate 'DROP INDEX APQ_TYPE_HIST001';
  EXCEPTION
    WHEN index_exists THEN
    NULL;
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE APQ_TYPE_HIST MODIFY BUSINESS_UNIT varchar2(3 char)';
  END;

  BEGIN
    Execute Immediate 'CREATE UNIQUE INDEX APQ_TYPE_HIST001 ON APQ_TYPE_HIST (  TYPE, TYPE_REV , BUSINESS_UNIT )';
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE APQ_TYPE_HIST ADD TYPE_ORDER NUMBER(10,0) NULL';
  EXCEPTION
    WHEN column_exists THEN
    NULL;
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE APQ_TYPE_HIST ADD AUTO_ASSIGN_AUTHOR_WCL varchar2(1 char) DEFAULT ''F'' NOT NULL';
  EXCEPTION
    WHEN column_exists THEN
    NULL;
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE APQ_TYPE_HIST ADD AUTO_ASSIGN_AUTHOR_WA varchar2(1 char) DEFAULT ''F'' NOT NULL';
  EXCEPTION
    WHEN column_exists THEN
    NULL;
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE APQ_TYPE_HIST ADD USE_EMAIL_FOR_APQ varchar2(1 char) DEFAULT ''T'' NOT NULL';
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