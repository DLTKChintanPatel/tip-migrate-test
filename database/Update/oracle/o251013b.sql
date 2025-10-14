/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Nikita Patel
   date: 10/13/2025
   versions: 10.20
   issue: TFS-2506384
   desc: Add ROUTING_REVISION column to Manufacturing Plan tables (renamed from MRP_ROUTE_REV)
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    cnt NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o251013b';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
    BEGIN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    END;

    ELSE
    BEGIN
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --			Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Add ROUTING_REVISION column to G_MANUFACTURING_PLAN table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN ADD ROUTING_REVISION VARCHAR2(20 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            dbms_output.put_line('Column ROUTING_REVISION already exists on table G_MANUFACTURING_PLAN.');
            NULL;
    END;

    -- Add ROUTING_REVISION column to G_MANUFACTURING_PLAN_AUDIT table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD ROUTING_REVISION VARCHAR2(20 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            dbms_output.put_line('Column ROUTING_REVISION already exists on table G_MANUFACTURING_PLAN_AUDIT.');
            NULL;
    END;

    -- Migrate data from MRP_ROUTE_REV to ROUTING_REVISION in G_MANUFACTURING_PLAN
    BEGIN
        EXECUTE IMMEDIATE 'UPDATE G_MANUFACTURING_PLAN SET ROUTING_REVISION = MRP_ROUTE_REV WHERE MRP_ROUTE_REV IS NOT NULL';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    -- Migrate data from MRP_ROUTE_REV to ROUTING_REVISION in G_MANUFACTURING_PLAN_AUDIT
    BEGIN
        EXECUTE IMMEDIATE 'UPDATE G_MANUFACTURING_PLAN_AUDIT SET ROUTING_REVISION = MRP_ROUTE_REV WHERE MRP_ROUTE_REV IS NOT NULL';
        EXCEPTION WHEN OTHERS THEN NULL;
    END;

    -- DROP OLD COLUMN MRP_ROUTE_REV FROM G_MANUFACTURING_PLAN AND G_MANUFACTURING_PLAN_AUDIT

    SELECT COUNT(*) INTO cnt FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'G_MANUFACTURING_PLAN' AND COLUMN_NAME = 'MRP_ROUTE_REV';
    IF cnt > 0 THEN
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN DROP COLUMN MRP_ROUTE_REV';
    END;
    END IF;

    SELECT COUNT(*) INTO cnt FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'G_MANUFACTURING_PLAN_AUDIT' AND COLUMN_NAME = 'MRP_ROUTE_REV';
    IF cnt > 0 THEN
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT DROP COLUMN MRP_ROUTE_REV';
    END;
    END IF;
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;

    END;
    END IF;
END;
/

EXIT;
