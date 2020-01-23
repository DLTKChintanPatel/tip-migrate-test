/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 07/11/2019
   versions: 7.10.9
      issue: Add an identity column in INT_SN_TRANS_TMP
       desc: 
 New Fields:

*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190712a';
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
		where upper(column_name) = 'SN_TRANS_TMP_ID'
		  and upper(table_name) = 'INT_SN_TRANS_TMP';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table INT_SN_TRANS_TMP add SN_TRANS_TMP_ID number(10,0)';
	  end if;
	  
	  Execute Immediate
	  'update INT_SN_TRANS_TMP set SN_TRANS_TMP_ID = rownum';
	  
	  Execute Immediate
	  'alter table INT_SN_TRANS_TMP add constraint INT_SN_TRANS_TMP_PK Primary Key(SN_TRANS_TMP_ID)';
	  
	  Execute Immediate
	  'CREATE SEQUENCE INT_SN_TRANS_TMP_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
	  
	  Execute Immediate
	  'CREATE OR REPLACE TRIGGER INT_SN_TRANS_TMP_TRG BEFORE INSERT ON INT_SN_TRANS_TMP FOR EACH ROW WHEN ((NEW.SN_TRANS_TMP_ID IS NULL) OR (NEW.SN_TRANS_TMP_ID = 0)) BEGIN :NEW.SN_TRANS_TMP_ID := INT_SN_TRANS_TMP_SEQ.NEXTVAL; END;';
	  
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