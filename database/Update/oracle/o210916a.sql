/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/16/2021
      issue: TWJ-5928
       desc: Update unique index for Q_SAVED_QUERY to add BUSINESSUNIT.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210916a';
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
    		Execute Immediate 'drop index Q_SAVED_QUERY_IDX';
        exception
            when object_not_exists then null;
        end;
        
        begin
    		Execute Immediate 'create unique index Q_SAVED_QUERY_IDX on Q_SAVED_QUERY (OWNER_ID, NAME, Q_TYPE, BUSINESS_UNIT)';
        exception
            when table_not_exists then null;
            when column_not_exists then null;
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