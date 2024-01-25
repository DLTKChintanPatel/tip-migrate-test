/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 03/03/2021
   versions: 10.0.0.16
      issue: TWJ-3843
       desc: Adding menu item for data segment export
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN

  filename := 'o210303a';
  res := update_begin_step(filename, '10.0.0.16');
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
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1096,'SFE',19,858,'F','frmSfeDataSegmentExport','Data Segment Export');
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
