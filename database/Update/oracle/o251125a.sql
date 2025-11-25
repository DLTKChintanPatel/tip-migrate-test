/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Claude
       date: 11/25/2025
   versions: 10.19.7
      issue: 1981404
       desc: Add SUBTIER_SITE_CODE column to support multiple site codes per subtier supplier
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    idx_exists NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
    index_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(index_not_exists, -1418);
BEGIN
    filename := 'o251125a';
    res := update_begin_step(filename, '10.19.7');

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

    -- Add SUBTIER_SITE_CODE column to G_VENDOR_SUBTIERS table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_VENDOR_SUBTIERS ADD SUBTIER_SITE_CODE VARCHAR2(50 CHAR)';
        dbms_output.put_line('Column SUBTIER_SITE_CODE added to G_VENDOR_SUBTIERS.');
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_VENDOR_SUBTIERS does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column SUBTIER_SITE_CODE already exists on table G_VENDOR_SUBTIERS.');
            NULL;
    END;

    -- Add SUBTIER_SITE_CODE column to G_VENDOR_SUBTIERS_HIST table
    BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_VENDOR_SUBTIERS_HIST ADD SUBTIER_SITE_CODE VARCHAR2(50 CHAR)';
        dbms_output.put_line('Column SUBTIER_SITE_CODE added to G_VENDOR_SUBTIERS_HIST.');
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_VENDOR_SUBTIERS_HIST does not exist.');
            NULL;
        WHEN column_exists THEN
            dbms_output.put_line('Column SUBTIER_SITE_CODE already exists on table G_VENDOR_SUBTIERS_HIST.');
            NULL;
    END;

    -- Drop old unique index G_VENDOR_SUBTIERS001 if it exists
    BEGIN
        -- Check if index exists and how many columns it has
        SELECT COUNT(*)
        INTO idx_exists
        FROM user_ind_columns
        WHERE index_name = 'G_VENDOR_SUBTIERS001';

        -- Only drop and recreate if it's the old 2-column version
        IF idx_exists = 2 THEN
        BEGIN
            dbms_output.put_line('Dropping old index G_VENDOR_SUBTIERS001...');
            EXECUTE IMMEDIATE 'DROP INDEX G_VENDOR_SUBTIERS001';
            dbms_output.put_line('Old index dropped.');

            -- Create new unique index including SUBTIER_SITE_CODE
            dbms_output.put_line('Creating new unique index G_VENDOR_SUBTIERS001 with SUBTIER_SITE_CODE...');
            EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX G_VENDOR_SUBTIERS001 ON G_VENDOR_SUBTIERS (G_VENDOR_SITES_PK, G_VENDOR_PK, SUBTIER_SITE_CODE)';
            dbms_output.put_line('New unique index created successfully.');
        END;
        ELSIF idx_exists = 3 THEN
        BEGIN
            dbms_output.put_line('Index G_VENDOR_SUBTIERS001 already includes SUBTIER_SITE_CODE. Skipping.');
        END;
        ELSIF idx_exists = 0 THEN
        BEGIN
            -- Index doesn't exist, create it with the new structure
            dbms_output.put_line('Creating unique index G_VENDOR_SUBTIERS001...');
            EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX G_VENDOR_SUBTIERS001 ON G_VENDOR_SUBTIERS (G_VENDOR_SITES_PK, G_VENDOR_PK, SUBTIER_SITE_CODE)';
            dbms_output.put_line('Unique index created successfully.');
        END;
        END IF;
        EXCEPTION
        WHEN index_not_exists THEN
            BEGIN
                -- Index doesn't exist, create it with the new structure
                dbms_output.put_line('Creating unique index G_VENDOR_SUBTIERS001...');
                EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX G_VENDOR_SUBTIERS001 ON G_VENDOR_SUBTIERS (G_VENDOR_SITES_PK, G_VENDOR_PK, SUBTIER_SITE_CODE)';
                dbms_output.put_line('Unique index created successfully.');
            END;
        WHEN OTHERS THEN
            dbms_output.put_line('Error handling index: ' || SQLERRM);
            RAISE;
    END;

    -- Add comments to document the new columns
    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_VENDOR_SUBTIERS.SUBTIER_SITE_CODE IS ''Site code of the subtier supplier. Allows same subtier to be associated with multiple site codes for a parent supplier.''';
        dbms_output.put_line('Comment added for G_VENDOR_SUBTIERS.SUBTIER_SITE_CODE.');
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_VENDOR_SUBTIERS does not exist.');
            NULL;
        WHEN OTHERS THEN
            dbms_output.put_line('Error adding comment to G_VENDOR_SUBTIERS.SUBTIER_SITE_CODE: ' || SQLERRM);
            NULL;
    END;

    BEGIN
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN G_VENDOR_SUBTIERS_HIST.SUBTIER_SITE_CODE IS ''Site code of the subtier supplier (historical record).''';
        dbms_output.put_line('Comment added for G_VENDOR_SUBTIERS_HIST.SUBTIER_SITE_CODE.');
        EXCEPTION
        WHEN table_not_exists THEN
            dbms_output.put_line('Table G_VENDOR_SUBTIERS_HIST does not exist.');
            NULL;
        WHEN OTHERS THEN
            dbms_output.put_line('Error adding comment to G_VENDOR_SUBTIERS_HIST.SUBTIER_SITE_CODE: ' || SQLERRM);
            NULL;
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    COMMIT;

    END;
    END IF;
END;
/
Exit;
