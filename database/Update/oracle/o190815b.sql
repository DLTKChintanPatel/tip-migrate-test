/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Travis
       date: 08/15/2019
   versions: 7.10
      issue: 
       desc: Add new columns in SN_TRANS tables.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190815b';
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
		where upper(column_name) = 'SUPERVISOR'
		  and upper(table_name) = 'SN_TRANS_CURR';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_CURR ADD SUPERVISOR VARCHAR2(8 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COMMENTS_MTSN'
		  and upper(table_name) = 'SN_TRANS_CURR';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_CURR ADD COMMENTS_MTSN NUMBER(10, 0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ATTACHMENT_GRP'
		  and upper(table_name) = 'SN_TRANS_CURR';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_CURR ADD ATTACHMENT_GRP NUMBER(10, 0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SUPERVISOR'
		  and upper(table_name) = 'SN_TRANS_CURR_AUDIT';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_CURR_AUDIT ADD SUPERVISOR VARCHAR2(8 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COMMENTS_MTSN'
		  and upper(table_name) = 'SN_TRANS_CURR_AUDIT';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_CURR_AUDIT ADD COMMENTS_MTSN NUMBER(10, 0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ATTACHMENT_GRP'
		  and upper(table_name) = 'SN_TRANS_CURR_AUDIT';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_CURR_AUDIT ADD ATTACHMENT_GRP NUMBER(10, 0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SUPERVISOR'
		  and upper(table_name) = 'SN_TRANS_HIST';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_HIST ADD SUPERVISOR VARCHAR2(8 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COMMENTS_MTSN'
		  and upper(table_name) = 'SN_TRANS_HIST';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_HIST ADD COMMENTS_MTSN NUMBER(10, 0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SUPERVISOR'
		  and upper(table_name) = 'SN_TRANS_HIST_AUDIT';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_HIST_AUDIT ADD SUPERVISOR VARCHAR2(8 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COMMENTS_MTSN'
		  and upper(table_name) = 'SN_TRANS_HIST_AUDIT';
	  if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE SN_TRANS_HIST_AUDIT ADD COMMENTS_MTSN NUMBER(10, 0)';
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