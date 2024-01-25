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

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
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
	  BEGIN
		Execute Immediate
		'ALTER TABLE RI_TRANSACT ADD INVENTORY_ITEM_NUMBER VARCHAR2(60 CHAR)';
	  EXCEPTION
	  WHEN column_exists THEN
	    NULL;
	  END;
	  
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