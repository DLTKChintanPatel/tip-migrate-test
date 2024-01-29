/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/13/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_OPERATION table
 New Fields: HOST_LAST_MODIFIED_DATE, HOST_LAST_IMPORT_DATE
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200214c';
  res := update_begin_step(filename, '10.0.0.10');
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
		where upper(column_name) = 'HOST_ORGANIZATION'
		  and upper(table_name) = 'STG_OPERATION';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_OPERATION RENAME COLUMN ORGANIZATION_ID TO HOST_ORGANIZATION';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'DATE_MODIFIED'
		  and upper(table_name) = 'STG_OPERATION';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE STG_OPERATION DROP COLUMN DATE_MODIFIED';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'WHO_MODIFIED'
		  and upper(table_name) = 'STG_OPERATION';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE STG_OPERATION DROP COLUMN WHO_MODIFIED';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'LAST_UPDATE_DATE'
		  and upper(table_name) = 'STG_OPERATION';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE STG_OPERATION DROP COLUMN LAST_UPDATE_DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'HOST_LAST_MODIFIED_DATE'
		  and upper(table_name) = 'STG_OPERATION';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_OPERATION ADD HOST_LAST_MODIFIED_DATE DATE';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'HOST_LAST_IMPORT_DATE'
		  and upper(table_name) = 'STG_OPERATION';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE STG_OPERATION ADD HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';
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