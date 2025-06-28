/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 16/07/2020
   versions: 10.0.0.14
      issue: TWJ-606
       desc: ADD new columns REQ_TASK_ACTION_DUE_DATE, STATUS_FOR_TASK_EMAIL, 
	   		 SEND_TASK_EMAIL_ASSIGNED, SEND_TASK_EMAIL_APPROVED, SEND_TASK_EMAIL_PRIOR 
			 in CA_TYPE_EXT amd CA_TYPE_EXT_HIST tables.
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200716d';
  res := update_begin_step(filename, '10.0.0.14');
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
		'ALTER TABLE CA_TYPE_EXT ADD REQ_TASK_ACTION_DUE_DATE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT ADD STATUS_FOR_TASK_EMAIL VARCHAR2(1 CHAR) DEFAULT (''P'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT ADD SEND_TASK_EMAIL_ASSIGNED VARCHAR2(1 CHAR) DEFAULT (''T'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT ADD SEND_TASK_EMAIL_APPROVED VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT ADD SEND_TASK_EMAIL_PRIOR VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD REQ_TASK_ACTION_DUE_DATE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD STATUS_FOR_TASK_EMAIL VARCHAR2(1 CHAR) DEFAULT (''P'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD SEND_TASK_EMAIL_ASSIGNED VARCHAR2(1 CHAR) DEFAULT (''T'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD SEND_TASK_EMAIL_APPROVED VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD SEND_TASK_EMAIL_PRIOR VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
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