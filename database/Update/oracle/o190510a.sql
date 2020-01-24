/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 05/10/2019
   versions: 7.10.9
      issue: 36591
       desc: Need new field to have ability to capture the data at Operation Level or Piece level
 New Fields: DATA_CAPTURE_LEVEL	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  v_sql LONG;
  index_not_exists exception;
  pragma exception_init(index_not_exists, -01418);
BEGIN
  filename := 'o190510a';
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
    where upper(column_name) = 'SERIAL_NUM'
      and upper(table_name) = 'SN_CUSTOM_DATA';
    if (v_column_exists = 0) then
      execute immediate 'alter table SN_CUSTOM_DATA add SERIAL_NUM varchar2(40 char)';
    end if;
	  
	  
	  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'SN_TRANS_HIST_SNSN'
      and upper(table_name) = 'SN_CUSTOM_DATA';
    if (v_column_exists = 0) then
      execute immediate 'alter table SN_CUSTOM_DATA add SN_TRANS_HIST_SNSN number(10, 0)';
    end if;
	  
	  execute immediate 'UPDATE SN_CUSTOM_DATA SET SN_TRANS_HIST_SNSN = 0';
	  
	  execute immediate 'alter table SN_CUSTOM_DATA modify (SN_TRANS_HIST_SNSN not null)';

    begin
      v_sql := 'drop index SN_CUSTOM_DATA001';
      execute immediate v_sql;
    exception
      WHEN index_not_exists THEN
        NULL;
    end;
	  
	  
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