/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ab
       date: 04/21/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: Add column G_OPERATION_HIST_PK to G_WORK_ORDER_OPERATION_STEPS,
             Add column G_OPERATION_HIST_PK to G_ROUTE_OPERATION_STEPS
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
--   already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
--   PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o210421a';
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
        EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS ADD G_OPERATION_HIST_PK NUMBER(10, 0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD G_OPERATION_HIST_PK NUMBER(10, 0)';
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