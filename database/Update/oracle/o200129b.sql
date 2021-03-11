/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/23/2020
      issue: TQ-1954
       desc:  Adding MRP_ROUTE_REV and ALTERNATE column in SN_SPEC_INSTRUCTIONS entity
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200129b';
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
		where upper(column_name) = 'MRP_ROUTE_REV'
		  and upper(table_name) = 'SN_SPEC_INSTRUCTIONS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SN_SPEC_INSTRUCTIONS ADD MRP_ROUTE_REV varchar2(6 char) NULL';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALTERNATE'
		  and upper(table_name) = 'SN_SPEC_INSTRUCTIONS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SN_SPEC_INSTRUCTIONS ADD ALTERNATE varchar2(10 char) NULL';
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