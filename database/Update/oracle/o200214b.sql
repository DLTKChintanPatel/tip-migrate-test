/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/12/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_COMM_CODE table
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200214b';
  res := update_begin_step(filename, '10.0.0.10');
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
		execute immediate 
		'ALTER TABLE STG_COMM_CODE MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate 
		'ALTER TABLE STG_COMM_CODE MODIFY R_STATUS DEFAULT ''A''';

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/

