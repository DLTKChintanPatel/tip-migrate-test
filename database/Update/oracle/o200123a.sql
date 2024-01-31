/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Dhaivat
       date: 01/21/2020
    versions: 10.0.0.10
      issue: 37828
       desc: Add new columns in GT_TYPE and GT_STATUS tables.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200123a';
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
		where upper(column_name) = 'MANAGE_CALIB_BY_STATUS'
		  and upper(table_name) = 'GT_TYPE';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE GT_TYPE ADD MANAGE_CALIB_BY_STATUS VARCHAR2(1 CHAR) DEFAULT ''N''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MANAGE_CALIB_BY_STATUS'
		  and upper(table_name) = 'GT_TYPE_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE GT_TYPE_HIST ADD MANAGE_CALIB_BY_STATUS VARCHAR2(1 CHAR) DEFAULT ''N''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PREVENT_CALIB'
		  and upper(table_name) = 'GT_STATUS';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE GT_STATUS ADD PREVENT_CALIB VARCHAR2(1 CHAR) DEFAULT ''F''';

	  end if;
	  
	  
		Execute Immediate
		'UPDATE GT_TYPE SET MANAGE_CALIB_BY_STATUS = ''N'' WHERE MANAGE_CALIB_BY_STATUS IS NULL';
		Execute Immediate
		'UPDATE GT_TYPE_HIST SET MANAGE_CALIB_BY_STATUS = ''N'' WHERE MANAGE_CALIB_BY_STATUS IS NULL';
		Execute Immediate
		'UPDATE GT_STATUS SET PREVENT_CALIB = ''F'' WHERE PREVENT_CALIB IS NULL';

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