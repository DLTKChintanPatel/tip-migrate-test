/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 08/16/2019
   versions: 7.10
      issue: 36879
       desc: Add comments mtsn and attachment group fields to SR Qualitative Analysis records.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190820b';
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
		where upper(column_name) = 'COMMENTS_MTSN'
		  and upper(table_name) = 'SR_QIC_RANKS';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE SR_QIC_RANKS ADD COMMENTS_MTSN NUMBER(10, 0)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ATTACHMENT_GRP'
		  and upper(table_name) = 'SR_QIC_RANKS';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE SR_QIC_RANKS ADD ATTACHMENT_GRP NUMBER(10, 0)';
	  end if;
	  
	  Execute Immediate
	  'UPDATE SR_QIC_RANKS SET ATTACHMENT_GRP = 0 WHERE ATTACHMENT_GRP IS NULL';
	 
	  Execute Immediate
	  'ALTER TABLE SR_QIC_RANKS MODIFY ATTACHMENT_GRP NUMBER(10, 0)';
	  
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