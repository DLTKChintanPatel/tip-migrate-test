/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: RJS
       date: 11/12/2019
   versions: 10.0.0.07
      issue:
       desc: Adding screen name to sn datasegments
 New Fields:
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191112f';
  res := update_begin_step(filename, '10.0.0.07');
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
		  and upper(table_name) = 'SN_CUSTOM_DATA';
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE SN_CUSTOM_DATA ADD SCREEN_NAME VARCHAR2(80 CHAR) DEFAULT ''shopData'' NOT NULL';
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