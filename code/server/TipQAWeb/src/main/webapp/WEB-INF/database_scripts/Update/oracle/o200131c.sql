/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 01/31/2020
   versions: 7.10
      issue: 39100
       desc: Add APPLIES_TO_CA_FOLLOWUP column in G_STANDARD_TEXT table.


       
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200131c';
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
		where upper(column_name) = 'APPLIES_TO_CA_FOLLOWUP'
		  and upper(table_name) = 'G_STANDARD_TEXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_STANDARD_TEXT ADD APPLIES_TO_CA_FOLLOWUP VARCHAR2(1 CHAR) DEFAULT ''F'''; 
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