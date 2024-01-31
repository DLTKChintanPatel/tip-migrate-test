/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Dhaivat
       date: 02/27/2020
   versions: 10.0.0.11
      issue: 39782
       desc: Add DATE_REVISED, REVISED_BY column in SPC_MACHINES, G_FINDING_CODES table.  
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200227a';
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
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DATE_REVISED'
		  and upper(table_name) = 'SPC_MACHINES';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SPC_MACHINES ADD DATE_REVISED DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'REVISED_BY'
		  and upper(table_name) = 'SPC_MACHINES';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SPC_MACHINES ADD REVISED_BY VARCHAR2(8 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DATE_REVISED'
		  and upper(table_name) = 'G_FINDING_CODES';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_FINDING_CODES ADD DATE_REVISED DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'REVISED_BY'
		  and upper(table_name) = 'G_FINDING_CODES';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_FINDING_CODES ADD REVISED_BY VARCHAR2(8 CHAR)';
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