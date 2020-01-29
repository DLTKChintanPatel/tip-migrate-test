/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/22/2019
   versions: WEB
      issue: 
       desc: Add new column for G_OPERATION_EXT as constraint
 New Fields: OPERATION_EXT_ID
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_sql LONG;
  v_column_exists number := 0;
  already_exists exception;
  seq_already_exists exception;
  table_exists exception;
  pragma exception_init(already_exists, -955);
  pragma exception_init(already_exists, -01735);
  pragma exception_init(table_exists, -942);
BEGIN
  filename := 'o190923d';
  res := update_begin_step(filename, '10.0.0.06');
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
		where upper(column_name) = 'OPERATION_EXT_ID'
		  and upper(table_name) = 'G_OPERATION_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_OPERATION_EXT ADD OPERATION_EXT_ID number(10,0)';
	  end if;

	  Execute Immediate
	  'UPDATE G_OPERATION_EXT SET OPERATION_EXT_ID = rownum';

    begin
      execute immediate 'ALTER TABLE G_OPERATION_EXT ADD constraint G_OPERATION_EXT_PK Primary Key(OPERATION_EXT_ID);';
    
	  
	  Execute Immediate
	    'CREATE SEQUENCE G_OPERATION_EXT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
	  
	  Execute Immediate
	  'CREATE OR REPLACE TRIGGER G_OPERATION_EXT_TRG BEFORE INSERT ON G_OPERATION_EXT FOR EACH ROW WHEN ((NEW.OPERATION_EXT_ID IS NULL) OR (NEW.OPERATION_EXT_ID = 0)) BEGIN :NEW.OPERATION_EXT_ID := G_OPERATION_EXT_SEQ.NEXTVAL; END;';
	  exception
      WHEN already_exists THEN
        NULL;
	  WHEN seq_already_exists THEN
        NULL; 
	  WHEN table_exists THEN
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