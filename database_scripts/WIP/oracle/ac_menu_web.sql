/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/22/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: Add menu items for FME
*/

DECLARE
    filename            varchar(10);
    res                 NUMBER;
    menuid              NUMBER;
    menu_seq            NUMBER;
    process_menuid      NUMBER;
    reports_menuid      NUMBER;
    admin_menuid        NUMBER;
    code_maint_menuid   NUMBER;
    general_menuid      NUMBER;
    module_setup_menuid NUMBER;
BEGIN
    filename := 'ac_menu_web';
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

            menuid := 2000;
            menu_seq := 1;

            process_menuid := menuid;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menuid, 'FME', @menu_seq, 0, 'M', '', 'PROCESS');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menuid := menuid + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menuid, 'FME', @menu_seq, @process_menuid, 'F', 'frmFmeProcess',
                        'FAILURE_MODE_EFFECTS');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

	    menuid := menuid + 1;
            menu_seq := menu_seq + 1;

            reports_menuid := menuid;

	    BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menuid, 'FME', @menu_seq, 0, 'M', '', 'REPORTS');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @reports_menu_id, 'F', 'frmFmeTracking',
                        'FME_TRACKING');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

	    menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            admin_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, 0, 'M', '', 'ADMINISTRATION');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            code_maint_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @admin_menu_id, 'M', '', 'CODE_MAINTENANCE');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @code_maint_menu_id, 'F', 'frmGCategoryCode', 'CATEGORY_CODE');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @code_maint_menu_id, 'F', 'frmFmeDetectionControl',
                        'DETECTION_CONTROL');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @code_maint_menu_id, 'F', 'frmFmeFailureMode', 'FAILURE_MODE');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @code_maint_menu_id, 'F', 'frmFmePreventionControl',
                        'PREVENTION_CONTROL');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            general_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, 0, 'M', '', 'GENERAL');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @general_menu_id, 'F', 'frmFmeEscalation', 'ESCALATION');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @general_menu_id, 'F', 'frmFmeVoid', 'VOID_FME');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            module_setup_menu_id := menu_id;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, 0, 'M', '', 'MODULE_SETUP');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
            END;

            menu_id := menu_id + 1;
            menu_seq := menu_seq + 1;

            BEGIN
                INSERT INTO AC_MENU_WEB
                (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
                VALUES (@menu_id, 'FME', @menu_seq, @module_setup_menu_id, 'F', 'frmFmeProcessReportType',
                        'FME_PROCESS_REPORT_TYPE');
            EXCEPTION
                EXCEPTIONWHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        menu_id := menu_id + 1;
        menu_seq := menu_seq + 1;

        BEGIN
            INSERT INTO AC_MENU_WEB
            (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
            VALUES (@menu_id, 'FME', @menu_seq, @module_setup_menu_id, 'F', 'frmFmeType', 'FME_TYPE');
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
