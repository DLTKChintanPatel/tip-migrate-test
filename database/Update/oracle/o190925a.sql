/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/24/2019
    versions: 10.0.0.6	
      issue: 
       desc: add flag on business unit to allow multiple users to login from the same station, record that station
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190925a';
  res := update_begin_step(filename, '10.0.0.06');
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
		where upper(column_name) = 'ALLOW_MULTI_TIME'
		  and upper(table_name) = 'G_BUSINESS_UNIT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_BUSINESS_UNIT ADD (ALLOW_MULTI_TIME VARCHAR2(1 CHAR) DEFAULT ''F'')';
	  end if;
	  
    Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CLOCK_FROM_MACHINE'
		  and upper(table_name) = 'SFE_CLOCK';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SFE_CLOCK ADD (CLOCK_FROM_MACHINE VARCHAR2(100 CHAR) )';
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