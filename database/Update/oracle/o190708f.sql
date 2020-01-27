/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/2/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional fields to G_TRANSACT_LOG 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190708f';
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
		where upper(column_name) = 'V_NUMBER'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add V_NUMBER varchar2(30 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SITE_CODE'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add SITE_CODE varchar2(15 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MODULE_TYPE'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add MODULE_TYPE varchar2(5 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SEQUENCE_NUMBER'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add SEQUENCE_NUMBER number(10, 0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'REVISION'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add REVISION varchar2(10 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'EVENT_TYPE'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add EVENT_TYPE varchar2(20 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'FORM'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add FORM varchar2(40 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'FILENAME'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add FILENAME varchar2(255 char)';
	  end if;
	  
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'YEAR_MONTH'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add YEAR_MONTH varchar2(41 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'AT_SN'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add AT_SN number(10, 0)';
	  end if;
	  
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'EXPORT_LICENSE'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add EXPORT_LICENSE varchar2(20 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'EXPORT_DATE_VALID'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add EXPORT_DATE_VALID date';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'EXPORT_CLASSIFICATION_US'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_US varchar2(50 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'EXPORT_CLASSIFICATION_UK'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_UK varchar2(60 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CONNECTION_IP'
		  and upper(table_name) = 'G_TRANSACT_LOG';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table G_TRANSACT_LOG add CONNECTION_IP varchar2(45 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ENABLE_TRANSACTION_LOGGING'
		  and upper(table_name) = 'G_SETUP';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE G_SETUP RENAME COLUMN ENABLE_TRANSACTION_LOGGING TO ENABLE_EXTERNAL_TRANS_LOGGING';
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