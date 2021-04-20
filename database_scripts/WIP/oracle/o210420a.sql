/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ab
       date: 04/2o/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: Add column COMMON_OPERATION to G_WORK_ORDER_OPERATION_STEPS,
             Add column COMMON_OPERATION to G_ROUTE_OPERATION_STEPS
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210420a';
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
        EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS ADD COMMON_OPERATION VARCHAR2(1 CHAR) DEFAULT ''F''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD COMMON_OPERATION VARCHAR2(1 CHAR) DEFAULT ''F''';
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