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

DECLARE
  v_column_exists number := 0;  
BEGIN
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'SEND_BUYER_MAT_OVER_CONS_NOTIF'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD SEND_BUYER_MAT_OVER_CONS_NOTIF VARCHAR2(1 CHAR)';
  end if;

end;
/

update G_ITEM_MASTER_EXT set SEND_BUYER_MAT_OVER_CONS_NOTIF = 'F' where SEND_BUYER_MAT_OVER_CONS_NOTIF is null;

alter table TCM_SETUP add MATL_OVER_CONS_NOTIF_TEMPLATE varchar2(100 char);

Insert Into SQL_UPDATE values ('o190908c', '7.10.11', SYSDATE, SYSDATE);
