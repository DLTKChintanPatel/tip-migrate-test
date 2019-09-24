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

DECLARE
  v_column_exists number := 0;  
BEGIN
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

end;
/

alter table IM_MATERIAL_ALLOCATION add COOLER_EXPIRATION_DATE date;

alter table IM_MATERIAL_ALLOCATION add REMAINING_COOLER_MINUTES number(10,0);

alter table GT_MASTER add STORAGE_TYPE varchar2(7 char);
update GT_MASTER set STORAGE_TYPE = 'N/A' where STORAGE_TYPE IS NULL;

alter table GT_MASTER_HIST add STORAGE_TYPE varchar2(7 char);
update GT_MASTER_HIST set STORAGE_TYPE = 'N/A' where STORAGE_TYPE IS NULL;

alter table TCM_TRANSACTION add STORAGE_TYPE varchar2(7 char);
