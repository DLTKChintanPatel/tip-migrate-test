/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-2291
       desc: Adding menu item entries for CM parents
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210913b';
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
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1130,'CM',1,0,'M','','Process');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1131,'CM',9,0,'M','','Reports');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1132,'CM',20,0,'M','','Administration');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1133,'CM',21,1132,'S','','Code Maintenance');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1134,'CM',40,1132,'S','','General');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

    BEGIN
        insert into ac_menu_web (menu_id,module_type,module_seq,parent_menu_id,menu_type,menu_item,menu_item_desc) values (1134,'APQ',60,1132,'S','','Module Setup');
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
