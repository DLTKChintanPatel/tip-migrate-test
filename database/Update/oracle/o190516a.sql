/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: ALTERNATE
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190516a';
  res := update_begin_step(filename, '7.10.9');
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
    where upper(column_name) = 'ALTERNATE'
      and upper(table_name) = 'G_MANUFACTURING_PLAN';
    if (v_column_exists = 0) then
      execute immediate 'alter table G_MANUFACTURING_PLAN add ALTERNATE varchar2(10 char)';
    end if;
	  
	  
    Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'ALTERNATE'
      and upper(table_name) = 'G_MANUFACTURING_PLAN_AUDIT';
    if (v_column_exists = 0) then
      execute immediate 'alter table G_MANUFACTURING_PLAN_AUDIT add ALTERNATE varchar2(10 char)';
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