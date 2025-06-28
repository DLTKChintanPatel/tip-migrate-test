/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Riley
       date: 12/09/2019
   versions: 10.0.0.08
      issue: 38921
       desc: TIPQA WEB: When Mfg Plan was moved from MD to SFE, some MD PWADMIN Parameters were not moved
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191209a';
  res := update_begin_step(filename, '10.0.0.08');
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
		  'ALTER TABLE SFE_PWADMIN ADD ALLOW_APPROVAL_OVERRIDE VARCHAR2(1 char)';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	    END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_WORK_ORDER VARCHAR2(1 char)';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	    END;
		
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALLOW_APPROVAL_OVERRIDE = ''F'' WHERE ALLOW_APPROVAL_OVERRIDE IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_EDIT_WORK_ORDER = ''F'' WHERE ALW_EDIT_WORK_ORDER IS NULL';
		
		BEGIN
		  Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALLOW_APPROVAL_OVERRIDE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_EDIT_WORK_ORDER';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_ADD_REQUIREMENT';
		EXCEPTION
		  WHEN column_not_exists THEN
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
