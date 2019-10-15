/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/12/2019
    versions: WEB
      issue: TQ-592
       desc: refactor bad operation data, if an opreation has plan number NULL then plan revision must be NULL
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190912b';
  res := update_begin_step(filename, '10.0.0.05');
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
	  'UPDATE G_OPERATION SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL';
	  
	  Execute Immediate
	  'UPDATE G_OPERATION_EXT SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL';
	  
	  Execute Immediate
	  'UPDATE G_OPERATION_HIST SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL';
	  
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