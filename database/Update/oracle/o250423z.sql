/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/23/2025
   versions: 10.19
      issue: 2360081,2360731
       desc: Insert NC POPUP data
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
BEGIN
    filename := 'o250423z';
    res := update_begin_step(filename, '10.19');
    IF res = 1 THEN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    ELSE
        dbms_output.put_line(concat('execute ', filename));
        -- ----------------------------------------------------------------------
        --            SQL STATEMENTS HERE
        -- ----------------------------------------------------------------------
        
        
        
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        COMMIT;
    END IF;
END;
/
EXIT;