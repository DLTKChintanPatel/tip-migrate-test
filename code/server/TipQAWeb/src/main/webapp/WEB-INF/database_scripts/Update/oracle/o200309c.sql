/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/09/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Set default value for several columns of STG_GT_CAL_RECORD
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200309c';
  res := update_begin_step(filename, '10.0.0.11');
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
		where upper(column_name) = 'CAL_COMPLETE'
		  and upper(table_name) = 'STG_GT_CAL_RECORD';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE STG_GT_CAL_RECORD MODIFY CAL_COMPLETE DEFAULT ''F''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ATTACHMENT_GRP'
		  and upper(table_name) = 'STG_GT_CAL_RECORD';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE STG_GT_CAL_RECORD MODIFY ATTACHMENT_GRP DEFAULT 0';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CAL_TYPE'
		  and upper(table_name) = 'STG_GT_CAL_RECORD';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE STG_GT_CAL_RECORD MODIFY CAL_TYPE DEFAULT ''C''';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PM_COMPLETE'
		  and upper(table_name) = 'STG_GT_CAL_RECORD';
	  
	  if (v_column_exists = 1) then
		  execute immediate 'ALTER TABLE STG_GT_CAL_RECORD MODIFY PM_COMPLETE DEFAULT ''F''';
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