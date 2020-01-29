/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/15/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add field to control security access to the Transaction Log screen 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190715e';
  res := update_begin_step(filename, '7.10.10');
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
		where upper(column_name) = 'ALLOW_ACCESS_SUPPLIER_AUDIT'
		  and upper(table_name) = 'AC_SECURITY_GROUP_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate  'alter table AC_SECURITY_GROUP_EXT add ALLOW_ACCESS_SUPPLIER_AUDIT varchar2(1 char) DEFAULT ''F'' NOT NULL';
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