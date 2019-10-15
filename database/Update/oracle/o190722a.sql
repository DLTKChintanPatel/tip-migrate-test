/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/22/2019
    versions: 7.10.10
      issue: 35655
       desc: Add Export Classification fields to AC_EXPORT_LICENSE and AUDIT
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190722a';
  res := update_begin_step(filename, '7.10.10');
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
	  'alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_US varchar2(50 char)';
	  
	  Execute Immediate
	  'alter table AC_EXPORT_LICENSE add EXPORT_CLASSIFICATION_UK varchar2(50 char)';
	  
      Execute Immediate
	  'alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_US varchar2(50 char)';
	  
	  Execute Immediate
	  'alter table AC_EXPORT_LICENSE_AUDIT add EXPORT_CLASSIFICATION_UK varchar2(50 char)';
	  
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