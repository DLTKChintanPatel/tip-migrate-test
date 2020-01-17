/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/17/2020
    versions: WEB
      issue: 1804
       desc: Set Default value for HOST_MRP_TYPE column
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200117a';
  res := update_begin_step(filename, '10.0.0.09');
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
		'UPDATE STG_VENDOR SET HOST_MRP_TYPE = ''TIPQA'' WHERE HOST_MRP_TYPE IS NULL';
		Execute Immediate
		'ALTER TABLE STG_VENDOR MODIFY HOST_MRP_TYPE VARCHAR2(12 char) DEFAULT ''TIPQA'' NOT NULL';
		
		Execute Immediate
		'UPDATE STG_PROJECT SET HOST_MRP_TYPE = ''TIPQA'' WHERE HOST_MRP_TYPE IS NULL';
		Execute Immediate
		'ALTER TABLE STG_PROJECT MODIFY HOST_MRP_TYPE VARCHAR2(12 char) DEFAULT ''TIPQA'' NOT NULL';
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