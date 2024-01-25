/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/06/2020
   versions: 10.0.0.10
      issue: 39596
       desc: Added to new fields in G_CONTRACT for showing Date Revised in Project to Plan Approval List
 New Fields: REVISED_BY , DATE_REVISED	
*/

set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200207a';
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
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'REVISED_BY'
		  and upper(table_name) = 'G_CONTRACT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_CONTRACT ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DATE_REVISED'
		  and upper(table_name) = 'G_CONTRACT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_CONTRACT ADD DATE_REVISED DATE NULL';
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