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
    res                 NUMBER;
    menuid              NUMBER;
    menu_seq            NUMBER;
    process_menuid      NUMBER;
    reports_menuid       NUMBER;
    admin_menuid        NUMBER;
    code_maint_menuid   NUMBER;
    general_menuid      NUMBER;
    module_setup_menuid NUMBER;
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

            BEGIN
               INSERT INTO AC_MENU_WEB(MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
               VALUES (2500, 'RSK', 1, 0, 'M', '', 'PROCESS');
            EXCEPTION
               WHEN DUP_VAL_ON_INDEX THEN
                  NULL;
            END;
            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2501, 'RSK', 2, 2500, 'F', 'frmRskProcess','RISK_MANAGEMENT');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2502, 'RSK', 3, 0, 'M', '', 'REPORTS');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2503, 'RSK', 4, 2502, 'F', 'frmRiskTracking', 'RISK_TRACKING');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2504, 'RSK', 5, 0, 'M', '', 'ADMINISTRATION');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2505, 'RSK', 6, 2504, 'M', '', 'CODE_MAINTENANCE');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2506, 'RSK', 7, 2505, 'F', 'frmRskPotentialAreasOfImpact', 'POTENTIAL_AREAS_OF_IMPACT');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2507, 'RSK', 8, 0, 'M', '', 'GENERAL');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;


            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2508, 'RSK', 9, 2507, 'F', 'frmRskEscalation', 'ESCALATION');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2509, 'RSK', 10, 2507, 'F', 'frmRskVoid', 'VOID_RSK');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2510, 'RSK', 11, 0, 'M', '', 'MODULE_SETUP');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2511, 'RSK', 12, 2510, 'F', 'frmRskProcessReportType','RSK_PROCESS_REPORT_TYPE');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                NULL;
            END;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (2512, 'RSK', 13, 2510, 'F', 'frmRskType', 'RSK_TYPE');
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