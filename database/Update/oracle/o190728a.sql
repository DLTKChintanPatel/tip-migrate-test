/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/28/2019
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
  filename := 'o190728a';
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
		where upper(column_name) = 'NOTI_TEMPLT_WARN_USER'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_WARN_USER VARCHAR2(100 CHAR) DEFAULT(''Default NC Notification Template'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_ESCALATION'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_ESCALATION VARCHAR2(100 CHAR) DEFAULT(''Default NC Escalation Template'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_ASSIGNED'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100 CHAR) DEFAULT(''Default NC Escalation Template'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_APPROVED'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_APPROVED VARCHAR2(100 CHAR) DEFAULT(''Default NC Escalation Template'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_TASK_COMPLETED'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_TASK_COMPLETED VARCHAR2(100 CHAR) DEFAULT(''Default NC Escalation Template'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'USE_EMAIL_FOR_NC'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_NC VARCHAR2(1 CHAR) DEFAULT(''T'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'USE_EMAIL_FOR_APPROVED'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_APPROVED VARCHAR2(1 CHAR) DEFAULT(''T'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'USE_EMAIL_FOR_TASK_COMPLETED'
		  and upper(table_name) = 'NC_TYPE_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_TASK_COMPLETED VARCHAR2(1 CHAR) DEFAULT(''T'')';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_WARN_USER'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_WARN_USER VARCHAR2(100 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_ESCALATION'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_ESCALATION VARCHAR2(100 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_ASSIGNED'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_APPROVED'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_APPROVED VARCHAR2(100 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'NOTI_TEMPLT_TASK_COMPLETED'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_TASK_COMPLETED VARCHAR2(100 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'USE_EMAIL_FOR_NC'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_NC VARCHAR2(1 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'USE_EMAIL_FOR_APPROVED'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_APPROVED VARCHAR2(1 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'USE_EMAIL_FOR_TASK_COMPLETED'
		  and upper(table_name) = 'NC_TYPE_EXT_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_TASK_COMPLETED VARCHAR2(1 CHAR)';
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