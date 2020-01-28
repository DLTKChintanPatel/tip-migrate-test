/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/16/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional field for attachment and purchasing detail logging 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190716b';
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
		where upper(column_name) = 'ATTACHMENT_GRP'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add ATTACHMENT_GRP number(10,0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PROPRIETARY'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add PROPRIETARY varchar2(1 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PO_NUMBER'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add PO_NUMBER varchar2(20 char)';
	  end if;
	  
      Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PO_LINE'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add PO_LINE number(10,0)';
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