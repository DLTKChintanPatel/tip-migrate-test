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
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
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

		Execute Immediate
		'ALTER TABLE SFE_PWADMIN ADD ALLOW_APPROVAL_OVERRIDE VARCHAR2(1 char)';
		Execute Immediate
		'ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_WORK_ORDER VARCHAR2(1 char)';
		
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALLOW_APPROVAL_OVERRIDE = ''F'' WHERE ALLOW_APPROVAL_OVERRIDE IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_EDIT_WORK_ORDER = ''F'' WHERE ALW_EDIT_WORK_ORDER IS NULL';
		
		Execute Immediate
		'ALTER TABLE MD_PWADMIN DROP COLUMN ALLOW_APPROVAL_OVERRIDE';
		
		Execute Immediate
		'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_EDIT_WORK_ORDER';
		
		Execute Immediate
		'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_ADD_REQUIREMENT';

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
