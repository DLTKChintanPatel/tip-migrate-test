/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/19/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add menu items for RSK
*/

DECLARE
    filename            varchar(10);
    res                  NUMBER;
    menu_id              NUMBER;
    process_menu_id      NUMBER;
    reports_menu_id      NUMBER;
    admin_menu_id        NUMBER;
    code_maint_menu_id   NUMBER;
    general_menu_id      NUMBER;
    module_setup_menu_id NUMBER;
BEGIN
    filename := 'o210519f';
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

            menu_id := 1114;

            process_menu_id := menu_id;

            BEGIN
               INSERT INTO AC_MENU_WEB(MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
               VALUES (menu_id, 'RSK', 103, 0, 'M', '', 'PROCESS');
            EXCEPTION
               WHEN DUP_VAL_ON_INDEX THEN
                  NULL;
            END;

            menu_id := menu_id + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 104, process_menu_id, 'F', 'frmRskProcess','RISK_MANAGEMENT');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            reports_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 105, 0, 'M', '', 'REPORTS');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 106, reports_menu_id, 'F', 'frmRiskTracking', 'RISK_TRACKING');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            admin_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 107, 0, 'M', '', 'ADMINISTRATION');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            code_maint_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 108, admin_menu_id, 'M', '', 'CODE_MAINTENANCE');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 109, code_maint_menu_id, 'F', 'frmRskPotentialAreasOfImpact', 'POTENTIAL_AREAS_OF_IMPACT');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            general_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 110, 0, 'M', '', 'GENERAL');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 111, general_menu_id, 'F', 'frmRskEscalation', 'ESCALATION');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 112, general_menu_id, 'F', 'frmRskVoid', 'VOID_RSK');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            module_setup_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 113, 0, 'M', '', 'MODULE_SETUP');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 114, module_setup_menu_id, 'F', 'frmRskProcessReportType','RSK_PROCESS_REPORT_TYPE');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                NULL;
            END;

            menu_id := menu_id + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (menu_id, 'RSK', 115, module_setup_menu_id, 'F', 'frmRskType', 'RSK_TYPE');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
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
