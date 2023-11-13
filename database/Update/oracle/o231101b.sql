/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 11/01/2023
   versions: 10.0.0.18
      issue: TFS-1952508
       desc: Add new columns VALIDATE_ASSIGNED_TO_DUE_DATE_WD, VALIDATE_ASSIGNED_TO_DUE_DATE_WCL
			 in NC_TYPE amd NC_TYPE_HIST tables.
			 Add new columns VALIDATE_ASSIGNED_TO_DUE_DATE_WCA, VALIDATE_ASSIGNED_TO_DUE_DATE_WFL
			 in CA_TYPE and CA_TYPE_HIST tables.
			 Add new column VALIDATE_ASSIGNED_TO_DUE_DATE_WP in APQ_TYPE and APQ_TYPE_HIST tables.
			 Add new column VALIDATE_ASSIGNED_TO_DUE_DATE_WP in CM_TYPE and CM_TYPE_HIST tables.
			 Add new columns VALIDATE_ASSIGNED_TO_DUE_DATE_WE, VALIDATE_ASSIGNED_TO_DUE_DATE_WR in DM_TYPE and DM_TYPE_HIST tables.
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o231101b';
  res := update_begin_step(filename, '10.0.0.18');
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
		'ALTER TABLE NC_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WD VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WD VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WCL VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WCL VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WCA VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WCA VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WFL VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WFL VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE APQ_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WP VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE APQ_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WP VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE CM_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WP VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE CM_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WP VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE DM_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE DM_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE DM_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WR VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate
		'ALTER TABLE DM_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WR VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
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