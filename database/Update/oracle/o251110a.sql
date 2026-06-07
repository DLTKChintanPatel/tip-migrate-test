/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh Jadhav
   date: 11/10/2025
   versions: 10.20
   issue: TFS-2093935-JMW-0007.13
   desc: Create G_HOST_ROUTE_CODE outbound table for Host Managed Routing integration
         This table stores routing header records that need to be sent to the host ERP system.
         TRANSTAT values: A=Add/Insert, U=Update, D=Delete, E=Error, C=Complete
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o251110a';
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

      -- TFS-2093935-JMW-0007.13: Create G_HOST_ROUTE_CODE outbound table
      BEGIN
        Execute Immediate
        'CREATE TABLE G_HOST_ROUTE_CODE (
          G_HOST_ROUTE_CODE_PK NUMBER(10,0) NOT NULL,
          ROUTE_CODE VARCHAR2(50) NOT NULL,
          ROUTE_DESC VARCHAR2(60),
          AUDIT_TRAIL_REVISION NUMBER(10,0),
          R_STATUS VARCHAR2(1),
          WHO_MODIFIED VARCHAR2(8),
          DATE_MODIFIED DATE,
          BUSINESS_UNIT VARCHAR2(3) NOT NULL,
          LINE_NUMBER NUMBER(10,0),
          ORIG_ROUTE_CODE VARCHAR2(50),
          WORK_ORDER VARCHAR2(50),
          ROUTING_REVISION VARCHAR2(20),
          SUPERSEDE_PREV VARCHAR2(1),
          HOST_MRP_TYPE VARCHAR2(12),
          HOST_ORGANIZATION VARCHAR2(10),
          HOST_LAST_IMPORT_DATE DATE,
          ROUTE_TYPE VARCHAR2(1),
          ROUTE_RELEASED VARCHAR2(1),
          ROUTE_NUMBER NUMBER(10,0) NOT NULL,
          ROUTING_SEQUENCE_ID NUMBER(10,0) NOT NULL,
          ALTERNATE VARCHAR2(60),
          OBSOLETE VARCHAR2(1),
          MO_TYPE VARCHAR2(10),
          TRANSTAT VARCHAR2(1),
          TRANSID NUMBER(10,0),
          PERSONEL_ID VARCHAR2(8),
          CONSTRAINT G_HOST_ROUTE_CODE_PK PRIMARY KEY (G_HOST_ROUTE_CODE_PK)
        )';
        dbms_output.put_line('Created G_HOST_ROUTE_CODE table');
        EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('Table G_HOST_ROUTE_CODE already exists');
      END;

      -- Create sequence for primary key
      BEGIN
        Execute Immediate 'CREATE SEQUENCE G_HOST_ROUTE_CODE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
        dbms_output.put_line('Created G_HOST_ROUTE_CODE_SEQ sequence');
        EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('Sequence G_HOST_ROUTE_CODE_SEQ already exists');
      END;

      -- TFS-2093935-JMW-0007.15: Create index for duplicate checking
      BEGIN
        Execute Immediate 'CREATE INDEX G_HOST_ROUTE_CODE_IDX1 ON G_HOST_ROUTE_CODE (
          BUSINESS_UNIT, ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_NUMBER,
          ROUTING_REVISION, ALTERNATE, TRANSTAT
        )';
        dbms_output.put_line('Created G_HOST_ROUTE_CODE_IDX1 index for duplicate checking');
        EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('Index G_HOST_ROUTE_CODE_IDX1 already exists');
      END;

      -- Create index for agent processing
      BEGIN
        Execute Immediate 'CREATE INDEX G_HOST_ROUTE_CODE_IDX2 ON G_HOST_ROUTE_CODE (TRANSTAT, BUSINESS_UNIT)';
        dbms_output.put_line('Created G_HOST_ROUTE_CODE_IDX2 index for agent processing');
        EXCEPTION
        WHEN object_exists THEN
          dbms_output.put_line('Index G_HOST_ROUTE_CODE_IDX2 already exists');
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