/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/14/2022
   versions: 10.0.0.17
      issue: TWJ-7692
       desc: Add INITIAL_CONTAINER_QTY column to TCM_INVENTORY and TCM_INVENTORY_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o221014e';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
   dbms_output.put_line(concat('execute ', filename));
   -- ----------------------------------------------------------------------
   --   Put all SQL statements here
   -- ----------------------------------------------------------------------
  
  BEGIN
   Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD INITIAL_CONTAINER_QTY NUMBER(14, 4) DEFAULT 1';
   EXCEPTION
    WHEN column_exists THEN
     NULL;
  END;
  
  BEGIN
   Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD INITIAL_CONTAINER_QTY NUMBER(14, 4) DEFAULT 1';
   EXCEPTION
    WHEN column_exists THEN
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