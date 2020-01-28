/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/19/2019
    versions: WEB
      issue: 
       desc:
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER; 
  v_sql LONG;
  index_not_exists exception;
  pragma exception_init(index_not_exists, -01418);
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190919a';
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

    BEGIN
      execute immediate 'DROP INDEX TCM_INVENTORY0001';
    exception
      WHEN index_not_exists THEN
        NULL;
	  END;

    BEGIN
      execute immediate 'CREATE UNIQUE INDEX TCM_INVENTORY0001 ON TCM_INVENTORY (INVENTORY_ITEM_NUMBER, PART_NUMBER ,BUSINESS_UNIT)';
    exception
      WHEN already_exists THEN
        NULL; -- suppresses ORA-00955 exception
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