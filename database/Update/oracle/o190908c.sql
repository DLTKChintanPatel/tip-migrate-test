/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/08/2019
   versions: WEB
      issue: 
       desc: Add new field in G_ITEM_MASTER_EXT and TCM_SETUP
 New Fields: SEND_BUYER_MAT_OVER_CONS_NOTIF, MATL_OVER_CONS_NOTIF_TEMPLATE
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190908c';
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
		where upper(column_name) = 'SEND_BUYER_MAT_OVER_CONS_NOTIF'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD SEND_BUYER_MAT_OVER_CONS_NOTIF VARCHAR2(1 CHAR)';
	  end if;
	  
	  execute immediate
	  'update G_ITEM_MASTER_EXT set SEND_BUYER_MAT_OVER_CONS_NOTIF = ''F'' where SEND_BUYER_MAT_OVER_CONS_NOTIF is null';
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MATL_OVER_CONS_NOTIF_TEMPLATE'
		  and upper(table_name) = 'TCM_SETUP';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'alter table TCM_SETUP add MATL_OVER_CONS_NOTIF_TEMPLATE varchar2(100 char)';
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