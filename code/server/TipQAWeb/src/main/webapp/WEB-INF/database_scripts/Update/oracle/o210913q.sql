/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-5829
       desc: Add column APPLIES_TO_CM to the G_TASK_CODE and G_TASK_PLAN_TEMPLATE_UPPER
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210913q';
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
        EXECUTE IMMEDIATE 'ALTER TABLE G_TASK_CODE ADD APPLIES_TO_CM VARCHAR2(1 CHAR) DEFAULT ''F''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_TASK_PLAN_TEMPLATE_UPPER ADD APPLIES_TO_CM VARCHAR2(1 CHAR) DEFAULT ''F''';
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