/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/06/2020
   versions: WEB
      issue: TWJ-1718
       desc: Insert menu item for IP Skip Lot.
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201106d';
  res := update_begin_step(filename, '10.0.0.15');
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
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES(127, 'IP', 29, 121, 'F', 'frmIpSkipLot', 'Skip Lot');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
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