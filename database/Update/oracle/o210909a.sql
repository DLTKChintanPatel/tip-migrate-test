/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/09/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: Removing unneeded columns from the database for RSK.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210909a';
  res := update_begin_step(filename, '10.0.0.16');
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

      begin
        Execute Immediate 'alter table RSK_TYPE_RPT_TYPE_REL modify (RSK_RPT_TYPE null)';
        Execute Immediate 'alter table RSK_TYPE_RPT_TYPE_REL drop column RSK_RPT_TYPE';
      exception
        when table_not_exists then
          null;
        when column_not_exists then
          null;
      end;
           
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