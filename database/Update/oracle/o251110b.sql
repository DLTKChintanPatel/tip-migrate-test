/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh Jadhav
   date: 11/10/2025
   versions: 10.20
   issue: TFS-2093935-JMW-0007.13
   desc: Create G_HOST_ROUTE_OPERATION_STEPS outbound table for Host Managed Routing integration
         This table stores routing operation step records that need to be sent to the host ERP system.
         TRANSTAT values: A=Add/Insert, U=Update, D=Delete, E=Error, C=Complete
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o251110b';
  res := update_begin_step(filename, '10.20');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

      -- TFS-2093935-JMW-0007.13: Create G_HOST_ROUTE_OPERATION_STEPS outbound table
      BEGIN
        Execute Immediate
        'CREATE TABLE G_HOST_ROUTE_OPERATION_STEPS (
          G_HOST_ROUTE_OPERATION_STEPS_PK NUMBER(10,0) NOT NULL,
          ROUTE_CODE VARCHAR2(50) NOT NULL,
          OPERATION_CODE VARCHAR2(15) NOT NULL,
          STEP_ORDER NUMBER(10,0) NOT NULL,
          AUDIT_TRAIL_REVISION NUMBER(10,0),
          OPERATION_HOURS NUMBER(9,4),
          BUSINESS_UNIT VARCHAR2(3) NOT NULL,
          WORK_CENTER VARCHAR2(30),
          DEPT_CODE VARCHAR2(20),
          REWORK_TYPE VARCHAR2(1),
          PRIORITY_OVERRIDE_TYPE VARCHAR2(1),
          STEP_ORDER_DESC VARCHAR2(60),
          HOST_ITEMID NUMBER(10,0),
          HOST_MRP_TYPE VARCHAR2(12),
          HOST_ORGANIZATION VARCHAR2(10),
          ROUTE_NUMBER NUMBER(10,0) NOT NULL,
          STEP_ORDER_SUB NUMBER(10,0),
          REWORK_STEP VARCHAR2(1),
          ROUTING_SEQUENCE_ID NUMBER(10,0) NOT NULL,
          ROUTING_REVISION VARCHAR2(20),
          STEP_TYPE VARCHAR2(20),
          OPERATION_TYPE VARCHAR2(20),
          LABOR_SUBCONTRACT VARCHAR2(20),
          OPERATION_RELEASE_STATUS VARCHAR2(20),
          PROCESS_TYPE VARCHAR2(20),
          RUN_TYPE VARCHAR2(20),
          SETUP_HOURS NUMBER(9,4),
          MOVE_HOURS NUMBER(9,4),
          QUEUE_HOURS NUMBER(9,4),
          OVERLAP_HOURS NUMBER(9,4),
          RATE_SOURCE VARCHAR2(20),
          KEY_RESOURCE VARCHAR2(20),
          ORGANIZATION VARCHAR2(10),
          ORG_ABBREV VARCHAR2(10),
          ENTRY_USER VARCHAR2(8),
          ENTRY_DATE DATE,
          CHANGE_USER VARCHAR2(8),
          CHANGE_DATE DATE,
          TRANSTAT VARCHAR2(1),
          CONSTRAINT G_HOST_ROUTE_OPERATION_STEPS_PK PRIMARY KEY (G_HOST_ROUTE_OPERATION_STEPS_PK)
        )';
        dbms_output.put_line('Created G_HOST_ROUTE_OPERATION_STEPS table');
        EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('Table G_HOST_ROUTE_OPERATION_STEPS already exists');
      END;

      -- Create sequence for primary key
      BEGIN
        Execute Immediate 'CREATE SEQUENCE G_HOST_ROUTE_OPERATION_STEPS_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
        dbms_output.put_line('Created G_HOST_ROUTE_OPERATION_STEPS_SEQ sequence');
        EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('Sequence G_HOST_ROUTE_OPERATION_STEPS_SEQ already exists');
      END;

      -- TFS-2093935-JMW-0007.15: Create index for duplicate checking
      BEGIN
        Execute Immediate 'CREATE INDEX G_HOST_ROUTE_OP_STEPS_IDX1 ON G_HOST_ROUTE_OPERATION_STEPS (
          BUSINESS_UNIT, ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_NUMBER,
          ROUTING_REVISION, STEP_ORDER, STEP_ORDER_SUB, OPERATION_CODE, TRANSTAT
        )';
        dbms_output.put_line('Created G_HOST_ROUTE_OP_STEPS_IDX1 index for duplicate checking');
        EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('Index G_HOST_ROUTE_OP_STEPS_IDX1 already exists');
      END;

      -- Create index for agent processing
      BEGIN
        Execute Immediate 'CREATE INDEX G_HOST_ROUTE_OP_STEPS_IDX2 ON G_HOST_ROUTE_OPERATION_STEPS (TRANSTAT, BUSINESS_UNIT)';
        dbms_output.put_line('Created G_HOST_ROUTE_OP_STEPS_IDX2 index for agent processing');
        EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('Index G_HOST_ROUTE_OP_STEPS_IDX2 already exists');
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
EXIT;