/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add NC Type settings for custom email notifications
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190730d';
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
	  Execute Immediate
	  'ALTER TABLE NC_TYPE_EXT MODIFY NOTI_TEMPLT_WARN_USER DEFAULT(''Default NC Escalation Template'')';
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_REASSIGNED'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_REASSIGNED VARCHAR2(100 char) DEFAULT(''Default NC Notification Template'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_REASSIGNED'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_REASSIGNED VARCHAR2(100 char)';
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