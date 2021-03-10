/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/17/2020
   versions: 10.0.0.11
      issue: Ontime 39321
       desc: Renaming column name of STG_GAGE_MASTER table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  v_column_exists number := 0;
BEGIN
  filename := 'o200317a';
  res := update_begin_step(filename, '10.0.0.11');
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
		BEGIN
		  Select count(*) into v_column_exists
			from user_tab_cols
			where upper(column_name) = 'TOOL_NUM'
			  and upper(table_name) = 'STG_GAGE_MASTER';
		  
		  if (v_column_exists = 0) then
			  execute immediate 'ALTER TABLE STG_GAGE_MASTER RENAME COLUMN TOOL_NU TO TOOL_NUM';
		  end if;
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;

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