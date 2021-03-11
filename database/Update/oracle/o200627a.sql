/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 27/06/2020
   versions: WEB
      issue: TWJ-38
       desc: Add MENU for IP In-Process Inspection Maintenance
 New Fields: INPROCESS_INSPECTION_MAINTENANCE
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200627a';
  res := update_begin_step(filename, '10.0.0.13');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --      Put all SQL statements here
    -- ----------------------------------------------------------------------
    Execute Immediate
      'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) SELECT 1073, ''IP'', 20, 121, ''F'', ''frmIpRecord'', ''INPROCESS_INSPECTION_MAINTENANCE'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU_WEB WHERE MENU_ID = 1073 OR MENU_ITEM = ''frmIpRecord'')';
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