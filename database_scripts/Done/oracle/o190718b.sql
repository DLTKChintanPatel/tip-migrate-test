/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/18/2019
	versions: WEB
      issue: 
       desc: 
 New Fields: SHELF_LIFE_WIP_EXPIRATION_DATE
*/

DECLARE
  v_column_exists number := 0;  
BEGIN
  Select count(*) into v_column_exists
    from user_tab_cols
    where upper(column_name) = 'SHELF_LIFE_WIP_EXPIRATION_DATE'
      and upper(table_name) = 'TCM_INVENTORY';
  
  if (v_column_exists = 0) then
      execute immediate 'ALTER TABLE TCM_INVENTORY ADD SHELF_LIFE_WIP_EXPIRATION_DATE DATE';
  end if;

end;
/

Insert Into SQL_UPDATE values ('o190718b', '7.10.10', SYSDATE, SYSDATE);
