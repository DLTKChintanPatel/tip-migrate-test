/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Krishna Mittal
   date: 10/31/2025
   versions: 10.20
   issue: TFS-2093937
   desc: Task 2.1 - Add HOST_MANAGED column to G_ROUTE_CODE table
         This column indicates whether a routing is managed by the host ERP system.
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o251031a';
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

    -- Add HOST_MANAGED column to G_ROUTE_CODE table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_CODE ADD (HOST_MANAGED VARCHAR2(1) DEFAULT ''F'')';
        dbms_output.put_line('Added HOST_MANAGED column to G_ROUTE_CODE table');

        -- Add column comment
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_ROUTE_CODE.HOST_MANAGED IS ''Host Managed Flag: Indicates if this routing is managed by the host ERP system (T/F). When T, routing was created/imported from host system and certain fields may be read-only.''';
        dbms_output.put_line('Added comment to G_ROUTE_CODE.HOST_MANAGED column');

        EXCEPTION
        WHEN column_exists THEN
            dbms_output.put_line('Column HOST_MANAGED already exists in G_ROUTE_CODE, skipping...');
    END;

    -- Update existing records where hostOrganization is populated to set HOST_MANAGED = 'T'
    -- This assumes that existing records with host organization data were imported from host
    BEGIN
        EXECUTE IMMEDIATE 'UPDATE G_ROUTE_CODE SET HOST_MANAGED = ''T'' WHERE HOST_ORGANIZATION IS NOT NULL AND HOST_MANAGED IS NULL';
        dbms_output.put_line('Updated existing G_ROUTE_CODE records with HOST_ORGANIZATION to set HOST_MANAGED = T');
        COMMIT;
    END;

    -- ----------------------------------------------------------------------
    --			End of SQL statements
    -- ----------------------------------------------------------------------
    res := update_end_step(filename);

    END;
    END IF;

END;
/
