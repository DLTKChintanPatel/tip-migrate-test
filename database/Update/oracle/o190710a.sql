/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/10/2019
      issue: 
       desc: Add new Columns in SR_VALID_STATUS
 New Fields: HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190710a';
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
		where upper(column_name) = 'HOST_MRP_TYPE'
		  and upper(table_name) = 'SR_VALID_STATUS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SR_VALID_STATUS ADD HOST_MRP_TYPE VARCHAR2(20 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'HOST_ORGANIZATION'
		  and upper(table_name) = 'SR_VALID_STATUS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SR_VALID_STATUS ADD HOST_ORGANIZATION VARCHAR2(10 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'HOST_LAST_IMPORT_DATE'
		  and upper(table_name) = 'SR_VALID_STATUS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SR_VALID_STATUS ADD HOST_LAST_IMPORT_DATE DATE';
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