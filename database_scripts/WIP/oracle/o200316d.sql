/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 03/16/2020
       desc: Adding change event to work instructions
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200316a';
  res := update_begin_step(filename, '10.0.0.11');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
                  dbms_output.put_line(concat('execute ', filename));
                  -- ----------------------------------------------------------------------
                  --                                          Put all SQL statements here
                  -- ----------------------------------------------------------------------

                BEGIN
                  Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD CHANGE_EVENT_NUM NUMBER(10,0) DEFAULT 0';
                EXCEPTION
                  WHEN column_exists THEN
                                NULL;
                END;

                BEGIN
                  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD CHANGE_EVENT_NUM NUMBER(10,0) DEFAULT 0';
                EXCEPTION
                  WHEN column_exists THEN
                                NULL;
                END;

                BEGIN
                  Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD CHANGE_EVENT_NUM NUMBER(10,0) DEFAULT 0';
                EXCEPTION
                  WHEN column_exists THEN
                                NULL;
                END;

                BEGIN
                  Execute Immediate 'ALTER TABLE SN_SPEC_INSTRUCTIONS ADD CHANGE_EVENT_NUM NUMBER(10,0) DEFAULT 0';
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











