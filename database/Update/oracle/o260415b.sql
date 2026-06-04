/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Krishna Mittal
       date: 04/15/2026
   versions: 10.20
      issue: 2647782
       desc: Add HOST_LAST_IMPORT_DATE (G_VENDOR) to SM Q_TYPE_FIELDS and
             Q_TYPE_QUICKFIELD. The prior script (o250509a) hardcoded ID=1437
             which may have been taken by IP_TYPE on some databases, preventing
             HOST_LAST_IMPORT_DATE from being inserted into Q_FIELD.
*/

DECLARE
    filename   VARCHAR(10);
    res        NUMBER;
    v_cnt      NUMBER;
    v_new_id   NUMBER;
    v_field_id NUMBER;
    v_q_order  NUMBER;
    v_qk_order NUMBER;
BEGIN
    filename := 'o260415b';
    res := update_begin_step(filename, '10.20');

    IF res = 1 THEN
        BEGIN
            DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
            RETURN;
        END;
    ELSE
        BEGIN
            DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));

            -- ----------------------------------------------------------------------
            -- Put all SQL statements here
            -- ----------------------------------------------------------------------

            -- Insert Q_FIELD for G_VENDOR.HOST_LAST_IMPORT_DATE if it does not exist
            SELECT COUNT(1) INTO v_cnt FROM Q_FIELD
            WHERE DB_FIELD = 'G_VENDOR.HOST_LAST_IMPORT_DATE'
              AND DISPLAY_KEY = 'HOST_LAST_IMPORT_DATE';

            IF v_cnt < 1 THEN
                SELECT MAX(ID) + 1 INTO v_new_id FROM Q_FIELD WHERE ID < 100000;
                BEGIN
                    INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
                    VALUES (v_new_id, 'HOST_LAST_IMPORT_DATE', 'SUPPLIER_INFO_GROUP', 'date', 'G_VENDOR.HOST_LAST_IMPORT_DATE', 'F');
                EXCEPTION
                    WHEN DUP_VAL_ON_INDEX THEN NULL;
                END;
            END IF;

            -- Get the field ID (newly inserted or pre-existing)
            SELECT ID INTO v_field_id FROM Q_FIELD
            WHERE DB_FIELD = 'G_VENDOR.HOST_LAST_IMPORT_DATE'
              AND DISPLAY_KEY = 'HOST_LAST_IMPORT_DATE';

            -- Add to SM Q_TYPE_FIELDS if not already present
            SELECT COUNT(1) INTO v_cnt FROM Q_TYPE_FIELDS
            WHERE Q_TYPE = 'SM' AND Q_FIELD_ID = v_field_id;

            IF v_cnt < 1 THEN
                SELECT MAX(Q_ORDER) + 1 INTO v_q_order FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SM';
                BEGIN
                    INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
                    VALUES ('SM', v_field_id, v_q_order, 'SUPPLIER_INFO_GROUP', 'date', null, null);
                EXCEPTION
                    WHEN DUP_VAL_ON_INDEX THEN NULL;
                END;
            END IF;

            -- Add to SM Q_TYPE_QUICKFIELD if not already present
            SELECT COUNT(1) INTO v_cnt FROM Q_TYPE_QUICKFIELD
            WHERE Q_TYPE = 'SM' AND Q_FIELD_ID = v_field_id;

            IF v_cnt < 1 THEN
                SELECT MAX(Q_ORDER) + 1 INTO v_qk_order FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'SM';
                BEGIN
                    INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
                    VALUES ('SM', v_field_id, v_qk_order, null, null);
                EXCEPTION
                    WHEN DUP_VAL_ON_INDEX THEN NULL;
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
