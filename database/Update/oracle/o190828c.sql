/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 28/08/2019
   versions: WEB
      issue: 
       desc: Add new column MACHINE_CAPABLE, MACHINE_DATA_RETRIEVAL_METHOD, MACHINE_DATA_DEVICE_ID to IP_COMM_CRIT and IP_COMM_CRIT_HIST table
	New Fields: MACHINE_CAPABLE, MACHINE_DATA_RETRIEVAL_METHOD, MACHINE_DATA_DEVICE_ID
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190828c';
  res := update_begin_step(filename, '7.10.11');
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
		where upper(column_name) = 'MACHINE_CAPABLE'
		  and upper(table_name) = 'IP_COMM_CRIT';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE IP_COMM_CRIT ADD MACHINE_CAPABLE varchar2(1 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MACHINE_DATA_RETRIEVAL_METHOD'
		  and upper(table_name) = 'IP_COMM_CRIT';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE IP_COMM_CRIT ADD MACHINE_DATA_RETRIEVAL_METHOD varchar2(1 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MACHINE_DATA_DEVICE_ID'
		  and upper(table_name) = 'IP_COMM_CRIT';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE IP_COMM_CRIT ADD MACHINE_DATA_DEVICE_ID varchar2(40 char)';
	  end if;
	  
	  Execute Immediate
	  'UPDATE IP_COMM_CRIT SET MACHINE_CAPABLE = ''F'' WHERE MACHINE_CAPABLE IS NULL';
	  
	  Execute Immediate
	  'UPDATE IP_COMM_CRIT SET MACHINE_DATA_RETRIEVAL_METHOD = ''S'' WHERE MACHINE_DATA_RETRIEVAL_METHOD IS NULL';
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MACHINE_CAPABLE'
		  and upper(table_name) = 'IP_COMM_CRIT_HIST';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_CAPABLE varchar2(1 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MACHINE_DATA_RETRIEVAL_METHOD'
		  and upper(table_name) = 'IP_COMM_CRIT_HIST';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_DATA_RETRIEVAL_METHOD varchar2(1 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MACHINE_DATA_DEVICE_ID'
		  and upper(table_name) = 'IP_COMM_CRIT_HIST';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_DATA_DEVICE_ID varchar2(40 char)';
	  end if;
	  
	  Execute Immediate
	  'UPDATE IP_COMM_CRIT_HIST SET MACHINE_CAPABLE = ''F'' WHERE MACHINE_CAPABLE IS NULL';
	  
	  Execute Immediate
	  'UPDATE IP_COMM_CRIT_HIST SET MACHINE_DATA_RETRIEVAL_METHOD = ''S'' WHERE MACHINE_DATA_RETRIEVAL_METHOD IS NULL';
	  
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