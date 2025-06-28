/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 04/21/2020
    versions: 10.0.0.12
      issue: 40473
       desc:  New Security Permission parameter to prevent user from Editing the “Planning Approval Type” on Mfg Plan or Work Inst
	    New Fields: ALW_EDIT_APPR_TYPE
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200421b';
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
		Execute Immediate 'ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_APPR_TYPE VARCHAR2(1 char)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  Execute Immediate 
	  'UPDATE SFE_PWADMIN SET ALW_EDIT_APPR_TYPE = ''F'' WHERE ALW_EDIT_APPR_TYPE IS NULL';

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