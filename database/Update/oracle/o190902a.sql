/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 02/09/2019
   versions: WEB
      issue: 
       desc: Add new column HOST_TRANSACTION_TYPE_ID, TRANSACTION_TYPE to TCM_ALLOC_STAT table and TCM_OVER_CONSUMPTION_VLD to G_ITEM_MASTER_EXT table
	New Fields: HOST_TRANSACTION_TYPE_ID, TRANSACTION_TYPE, G_ITEM_MASTER_EXT
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190902a';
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
		where upper(column_name) = 'TCM_OVER_CONSUMPTION_VLD'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD TCM_OVER_CONSUMPTION_VLD VARCHAR2(1 CHAR)';
	  end if;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE TCM_ALLOC_STAT ADD HOST_TRANSACTION_TYPE_ID varchar2(40 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE TCM_ALLOC_STAT ADD TRANSACTION_TYPE varchar2(1 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  Execute Immediate
	  'UPDATE TCM_ALLOC_STAT SET TRANSACTION_TYPE = ''P'' WHERE TRANSACTION_TYPE IS NULL';
	  
	  Execute Immediate
	  'UPDATE G_ITEM_MASTER_EXT SET TCM_OVER_CONSUMPTION_VLD = ''N'' WHERE TCM_OVER_CONSUMPTION_VLD IS NULL';
	  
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