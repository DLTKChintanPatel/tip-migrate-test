/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/25/2019
    versions: 10.0.0.6	
      issue: 
       desc: Remove default constraints and make HOST_MRP_TYPE nullable 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190925d';
  res := update_begin_step(filename, '10.0.0.06');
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
	  'Alter Table G_DEPARTMENTS MODIFY HOST_LAST_IMPORT_DATE Default NULL';
	  
	  Execute Immediate
	  'Alter Table G_DEPARTMENTS MODIFY HOST_MRP_TYPE Default NULL';
	  
	  Execute Immediate
	  'ALTER TABLE G_DEPARTMENTS MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) NULL';
	  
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