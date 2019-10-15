/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/10/2019
      issue: 
       desc: Add new Columns in SR_VALID_STATUS
 New Fields: HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190710a';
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
	  'ALTER TABLE SR_VALID_STATUS ADD HOST_MRP_TYPE VARCHAR2(20 char)';
	  
	  Execute Immediate
	  'ALTER TABLE SR_VALID_STATUS ADD HOST_ORGANIZATION VARCHAR2(10 char)';
	  
      Execute Immediate
	  'ALTER TABLE SR_VALID_STATUS ADD HOST_LAST_IMPORT_DATE DATE';
	  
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