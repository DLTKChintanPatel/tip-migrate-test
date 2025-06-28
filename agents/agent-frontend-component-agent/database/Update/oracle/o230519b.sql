/*
    Dev_Sql Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
    date: 05/19/2023
    versions: 10.0.0.17
    issue: TWJ-9525
    desc: Update SHELF_LIFE_CALC_DATE_TYPE Of G_ITEM_MASTER_EXT, TCM_INVENTORY, TCM_INVENTORY_HIST for existing parts
*/

DECLARE
	filename VARCHAR2(10);
	res NUMBER;    
    ex NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
	filename := 'o230519b';

	res := update_begin_step(filename, '10.0.0.17');
    IF res = 1 THEN
        DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
        RETURN;
    ELSE
        BEGIN

            DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));
            -- ----------------------------------------------------------------------
            --			Put all SQL statements here
            -- ----------------------------------------------------------------------

            SELECT COUNT(*) INTO ex FROM user_tab_columns WHERE table_name = 'G_ITEM_MASTER_EXT' AND column_name = 'SHELF_LIFE_CALC_DATE_TYPE';
            IF ex = 1 THEN
                UPDATE G_ITEM_MASTER_EXT SET SHELF_LIFE_CALC_DATE_TYPE = 'M' WHERE REQUIRE_MANUFACTURE_DATE = 'T';
            END IF;

            SELECT COUNT(*) INTO ex FROM user_tab_columns WHERE table_name = 'TCM_INVENTORY' AND column_name = 'SHELF_LIFE_CALC_DATE_TYPE';
            IF ex = 1 THEN
                UPDATE TCM_INVENTORY 
                SET SHELF_LIFE_CALC_DATE_TYPE = 'M'
                WHERE PART_NUMBER IN (SELECT G_ITEM_MASTER_EXT.PART_NUMBER FROM G_ITEM_MASTER_EXT WHERE G_ITEM_MASTER_EXT.SHELF_LIFE_CALC_DATE_TYPE = 'M' AND 
				(G_ITEM_MASTER_EXT.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT OR
				G_ITEM_MASTER_EXT.BUSINESS_UNIT IN (SELECT G_BUSINESS_UNIT.PARENT_BU FROM G_BUSINESS_UNIT WHERE G_BUSINESS_UNIT.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT AND G_BUSINESS_UNIT.PARENT_BU IS NOT NULL)));
            END IF;

            SELECT COUNT(*) INTO ex FROM user_tab_columns WHERE table_name = 'TCM_INVENTORY_HIST' AND column_name = 'SHELF_LIFE_CALC_DATE_TYPE';
            IF ex = 1 THEN
                UPDATE TCM_INVENTORY_HIST 
                SET SHELF_LIFE_CALC_DATE_TYPE = 'M'
                WHERE PART_NUMBER IN (SELECT G_ITEM_MASTER_EXT.PART_NUMBER FROM G_ITEM_MASTER_EXT WHERE G_ITEM_MASTER_EXT.SHELF_LIFE_CALC_DATE_TYPE = 'M' AND 
				(G_ITEM_MASTER_EXT.BUSINESS_UNIT = TCM_INVENTORY_HIST.BUSINESS_UNIT OR
				G_ITEM_MASTER_EXT.BUSINESS_UNIT IN (SELECT G_BUSINESS_UNIT.PARENT_BU FROM G_BUSINESS_UNIT WHERE G_BUSINESS_UNIT.BUSINESS_UNIT = TCM_INVENTORY_HIST.BUSINESS_UNIT AND G_BUSINESS_UNIT.PARENT_BU IS NOT NULL)));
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