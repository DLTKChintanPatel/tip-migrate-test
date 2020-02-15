/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/12/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_LOCATION_CODES table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200214d';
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
		'ALTER TABLE STG_LOCATION_CODES MODIFY TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A''';
		execute immediate 
		'ALTER TABLE STG_LOCATION_CODES MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/

