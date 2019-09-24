/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: TRACE_BY_INVENTORY_ITEM_NUMBER
*/

DECLARE
  v_column_exists number := 0;  
BEGIN
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'TRACE_BY_INVENTORY_ITEM_NUMBER'
      and upper(table_name) = 'G_ITEM_MASTER_EXT';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD TRACE_BY_INVENTORY_ITEM_NUMBER VARCHAR2(1 CHAR) DEFAULT ''F''';
  end if;

end;
/
