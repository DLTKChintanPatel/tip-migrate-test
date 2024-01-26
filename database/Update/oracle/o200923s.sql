/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Chintan
       date: 09/23/2020
   versions: WEB
      issue: TWJ-1058
       desc: Insert query for GT Escalation in menu item access.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200923s';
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
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc)
        values (1090, 'GT', 100, 476, 'F', 'frmGtEscalation', 'ESCALATION'); 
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
