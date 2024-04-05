/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Noah Ratzburg
       date: 04/04/2024
   versions: WEB
      issue: 
       desc: 
 New Fields: SCREEN_NAME
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o240404';
  res := update_begin_step(filename, '17.7');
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
		where upper(column_name) = 'SCREEN_NAME'
		  and upper(table_name) = 'RI_CUSTOM_DATA';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE RI_CUSTOM_DATA ADD SCREEN_NAME NVARCHAR(80)';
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