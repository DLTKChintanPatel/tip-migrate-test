/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/11/2019
   versions: WEB - 10.0.0.07
      issue: TQ-1177
       desc: Add INVENTORY_ITEM_NUMBER Column in RI_TRANSACT
 New Fields: INVENTORY_ITEM_NUMBER
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191111a';
  res := update_begin_step(filename, '10.0.0.07');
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
		where upper(column_name) = 'INVENTORY_ITEM_NUMBER'
		  and upper(table_name) = 'RI_TRANSACT';
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE RI_TRANSACT ADD INVENTORY_ITEM_NUMBER VARCHAR2(60 CHAR)';
	  end if;
	  
	  Execute Immediate
	  'UPDATE RI_TRANSACT SET INVENTORY_ITEM_NUMBER = (SELECT INVENTORY_ITEM_NUMBER FROM RI_TRANSACT_EXT WHERE RI_TRANSACT.RI_TRANSACT_PK = RI_TRANSACT_EXT.RI_TRANSACT_PK)';
	  
	  Execute Immediate
	  'DROP TABLE RI_TRANSACT_EXT';
	  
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