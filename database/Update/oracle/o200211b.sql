/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020  
     Mods by    : Rama
     Create date: 11/02/2020
     versions   : V7.10.13
     TIP ID     : 36706
     Description: Script to add column 'APPLIES_TO_PM_DAYS' in table(GT_COMM_CRIT, GT_COMM_CRIT_HIST, GT_CAL_CRITERIA and GT_CAL_CRITERIAHST)
     new fields : APPLIES_TO_PM_DAYS in table(GT_COMM_CRIT, GT_COMM_CRIT_HIST, GT_CAL_CRITERIA and GT_CAL_CRITERIAHST)
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200211b';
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
		Execute Immediate 'alter table GT_COMM_CRIT add APPLIES_TO_PM_DAYS varchar2(1 char)  DEFAULT (''F'') not null';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'alter table GT_COMM_CRIT_HIST add APPLIES_TO_PM_DAYS varchar2(1 char)  DEFAULT (''F'') not null';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'alter table GT_CAL_CRITERIA add APPLIES_TO_PM_DAYS varchar2(1 char)  DEFAULT (''F'') not null';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate 'alter table GT_CAL_CRITERIAHST add APPLIES_TO_PM_DAYS varchar2(1 char)  DEFAULT (''F'') not null';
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