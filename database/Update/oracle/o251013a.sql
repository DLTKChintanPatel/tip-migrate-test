/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: TIP Technologies
       date: 10/13/2025
   versions: 10.20
      issue: TFS-2434519 / TFS-2506384
       desc: Rename ROUTE_REV and MRP_ROUTE_REV columns in G_ROUTE_CODE and G_ROUTE_OPERATION_STEPS tables
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  duplicate_column_name EXCEPTION;
  PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
  filename := 'o251013a';
  res := update_begin_step(filename, '10.19.20');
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

      -- G_ROUTE_CODE table: Rename ROUTE_REV to AUDIT_TRAIL_REVISION
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_CODE RENAME COLUMN ROUTE_REV TO AUDIT_TRAIL_REVISION';
        dbms_output.put_line('Renamed column ROUTE_REV to AUDIT_TRAIL_REVISION in G_ROUTE_CODE table');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column ROUTE_REV does not exist in G_ROUTE_CODE table');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column AUDIT_TRAIL_REVISION already exists in G_ROUTE_CODE table');
      END;

      -- G_ROUTE_CODE table: Rename MRP_ROUTE_REV to ROUTING_REVISION
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_CODE RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        dbms_output.put_line('Renamed column MRP_ROUTE_REV to ROUTING_REVISION in G_ROUTE_CODE table');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column MRP_ROUTE_REV does not exist in G_ROUTE_CODE table');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column ROUTING_REVISION already exists in G_ROUTE_CODE table');
      END;

      -- G_ROUTE_OPERATION_STEPS table: Rename ROUTE_REV to AUDIT_TRAIL_REVISION
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS RENAME COLUMN ROUTE_REV TO AUDIT_TRAIL_REVISION';
        dbms_output.put_line('Renamed column ROUTE_REV to AUDIT_TRAIL_REVISION in G_ROUTE_OPERATION_STEPS table');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column ROUTE_REV does not exist in G_ROUTE_OPERATION_STEPS table');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column AUDIT_TRAIL_REVISION already exists in G_ROUTE_OPERATION_STEPS table');
      END;

      -- G_ROUTE_OPERATION_STEPS table: Rename MRP_ROUTE_REV to ROUTING_REVISION
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS RENAME COLUMN MRP_ROUTE_REV TO ROUTING_REVISION';
        dbms_output.put_line('Renamed column MRP_ROUTE_REV to ROUTING_REVISION in G_ROUTE_OPERATION_STEPS table');
        EXCEPTION
        WHEN column_not_exists THEN
            dbms_output.put_line('Column MRP_ROUTE_REV does not exist in G_ROUTE_OPERATION_STEPS table');
        WHEN duplicate_column_name THEN
            dbms_output.put_line('Column ROUTING_REVISION already exists in G_ROUTE_OPERATION_STEPS table');
      END;

      -- Recreate index G_ROUTE_CODE001 with new column names
      BEGIN
        EXECUTE IMMEDIATE 'DROP INDEX G_ROUTE_CODE001';
        dbms_output.put_line('Dropped index G_ROUTE_CODE001');
        EXCEPTION
        WHEN OTHERS THEN
            dbms_output.put_line('Index G_ROUTE_CODE001 does not exist or cannot be dropped');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, AUDIT_TRAIL_REVISION, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ROUTING_REVISION)';
        dbms_output.put_line('Created index G_ROUTE_CODE001 with new column names');
        EXCEPTION
        WHEN object_exists THEN
            dbms_output.put_line('Index G_ROUTE_CODE001 already exists');
      END;

      dbms_output.put_line('Successfully renamed columns in G_ROUTE_CODE and G_ROUTE_OPERATION_STEPS tables');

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