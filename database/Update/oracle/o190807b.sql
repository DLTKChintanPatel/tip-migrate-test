/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: TQ-160
       desc: Add column WORK_SHIFT in SFE_CLOCK, SN_TRANS_HIST, SN_TRANS_HIST_AUDIT table 
 New Fields: WORK_SHIFT
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190807b';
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
		where upper(column_name) = 'WORK_SHIFT'
		  and upper(table_name) = 'SFE_CLOCK';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SFE_CLOCK ADD WORK_SHIFT varchar2(20 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'WORK_SHIFT'
		  and upper(table_name) = 'SN_TRANS_HIST';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SN_TRANS_HIST ADD WORK_SHIFT varchar2(20 char)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'WORK_SHIFT'
		  and upper(table_name) = 'SN_TRANS_HIST_AUDIT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE SN_TRANS_HIST_AUDIT ADD WORK_SHIFT varchar2(20 char)';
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