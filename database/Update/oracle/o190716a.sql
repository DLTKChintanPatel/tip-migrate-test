/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/16/2019
   versions: 7.10.10
      issue: 
       desc: 
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  already_exists exception;
  seq_not_exists exception;
  trigger_exists exception;
  pragma exception_init(already_exists, -01735);
  pragma exception_init(seq_not_exists, -955);
  pragma exception_init(trigger_exists, -38824);
BEGIN
  filename := 'o190716a';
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
		where upper(column_name) = 'APPLIES_TO_FRACAS'
		  and upper(table_name) = 'STG_PROJECT';
	  if (v_column_exists = 1) then
		  Execute Immediate 'ALTER TABLE STG_PROJECT DROP COLUMN APPLIES_TO_FRACAS';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'AGENT_LOG_DETAIL_ID'
		  and upper(table_name) = 'G_AGENT_LOG_DETAIL';
	  if (v_column_exists = 0) then
		  Execute Immediate 'alter table G_AGENT_LOG_DETAIL add AGENT_LOG_DETAIL_ID number(10,0)';
	  end if;
	  
	  Execute Immediate
	  'update G_AGENT_LOG_DETAIL set AGENT_LOG_DETAIL_ID = rownum';
	  
	  begin
		execute immediate 'alter table G_AGENT_LOG_DETAIL add constraint G_AGENT_LOG_DETAIL_PK Primary Key(AGENT_LOG_DETAIL_ID);';
      exception
	   WHEN already_exists THEN
		 NULL; 
	  end;
	  
	  begin
		Execute Immediate
		'CREATE SEQUENCE G_AGENT_LOG_DETAIL_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
	  exception
	   WHEN seq_not_exists THEN
		NULL;
	  end;
	  
	  begin
		Execute Immediate
		'CREATE OR REPLACE TRIGGER G_AGENT_LOG_DETAIL_TRG BEFORE INSERT ON G_AGENT_LOG_DETAIL FOR EACH ROW WHEN ((NEW.AGENT_LOG_DETAIL_ID IS NULL) OR (NEW.AGENT_LOG_DETAIL_ID = 0)) BEGIN :NEW.AGENT_LOG_DETAIL_ID := G_AGENT_LOG_DETAIL_SEQ.NEXTVAL; END;';
	  exception
	   WHEN trigger_exists THEN
		NULL;
	  end;
	  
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