/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10.0.0.08
   versions: WEB
      issue: 
       desc: Add Revised by and Date Revised columns into Part Criticality code table
 New Fields: REVISED_BY, DATE_REVISED
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191126b';
  res := update_begin_step(filename, '10.0.0.08');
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
		
    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_PART_CRITICALITY';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_PART_CRITICALITY ADD REVISED_BY VARCHAR2(8 char) NULL';
    end if;
    
    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_PART_CRITICALITY';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_PART_CRITICALITY ADD DATE_REVISED DATE NULL';
    end if;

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







