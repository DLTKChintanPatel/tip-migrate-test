/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Rama
       date: 10/30/2019
    versions: 7.10.13
      issue: 37609, 37073
       desc: Add LIMIT_SPECIFIC_OPERATION_STEPS field in NC_TYPE and NC_TYPE_HIST table
 Add  LIMIT_HOLD_OPERATIONS field in NC_PWADMIN table defaulting to False.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191030b';
  res := update_begin_step(filename, '10.0.0.12');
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
		Execute Immediate 'alter table NC_TYPE add LIMIT_SPECIFIC_OPERATION_STEPS varchar2(50 char)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'alter table NC_TYPE_HIST add LIMIT_SPECIFIC_OPERATION_STEPS varchar2(50 char)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'alter table NC_PWADMIN add LIMIT_HOLD_OPERATIONS varchar2(1 char) DEFAULT (''F'') NOT NULL';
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