/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: COOLER_LIFE_MINUTES, COOLER_LIFE_WARNING_MINUTES, COOLER_EXPIRATION_DATE, REMAINING_COOLER_MINUTES, STORAGE_TYPE
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190627e';
  res := update_begin_step(filename, '7.10.9');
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
		where upper(column_name) = 'COOLER_LIFE_MINUTES'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD COOLER_LIFE_MINUTES NUMBER(10)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'COOLER_LIFE_WARNING_MINUTES'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD COOLER_LIFE_WARNING_MINUTES NUMBER(10)';
	  end if;
	  
	  BEGIN
		execute immediate
		'alter table IM_MATERIAL_ALLOCATION add COOLER_EXPIRATION_DATE date';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table IM_MATERIAL_ALLOCATION add REMAINING_COOLER_MINUTES number(10,0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table GT_MASTER add STORAGE_TYPE varchar2(7 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  
	  execute immediate
	  'update GT_MASTER set STORAGE_TYPE = ''N/A'' where STORAGE_TYPE IS NULL';
	  
	  BEGIN
		execute immediate
		'alter table GT_MASTER_HIST add STORAGE_TYPE varchar2(7 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  execute immediate
	  'update GT_MASTER_HIST set STORAGE_TYPE = ''N/A'' where STORAGE_TYPE IS NULL';
	  BEGIN
		execute immediate
		'alter table TCM_TRANSACTION add STORAGE_TYPE varchar2(7 char)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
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