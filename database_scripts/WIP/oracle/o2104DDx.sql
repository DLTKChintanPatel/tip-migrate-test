/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/DD/2021
   versions: 10.0.0.16
      issue: TWJ-4577
       desc: Add column ALW_SCHEDULE_STAT_IMPACT_APQ to the G_TASK_CODE, 
            Add columns SCHEDULE_AUTOMATION and TIME_OF_DAY_TO_RUN to APQ_TYPE and APQ_TYPE_HIST,
            Add column  SCHEDULE_STATUS to APQ_TASK_PLAN and APQ_TASK_PLAN_HIST,
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o2104DDx';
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
        EXECUTE IMMEDIATE 'ALTER TABLE G_TASK_CODE ADD ALW_SCHEDULE_STAT_IMPACT_APQ VARCHAR2(1 CHAR) DEFAULT ''F''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE ADD SCHEDULE_AUTOMATION VARCHAR2(1 CHAR) DEFAULT ''M''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE ADD TIME_OF_DAY_TO_RUN VARCHAR2(11 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST ADD SCHEDULE_AUTOMATION VARCHAR2(1 CHAR) DEFAULT ''M''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE APQ_TYPE_HIST ADD TIME_OF_DAY_TO_RUN VARCHAR2(11 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE APQ_TASK_PLAN ADD SCHEDULE_STATUS VARCHAR2(8 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE APQ_TASK_PLAN_HIST ADD SCHEDULE_STATUS VARCHAR2(8 CHAR)';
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