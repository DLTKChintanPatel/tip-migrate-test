  /*
     Quality Database Modification SQL Script
     Copyright (C) TIP Technologies, Inc. 1989-2025
      mods by: TIP Technologies
         date: 07/10/2025
     versions: 10.20.0
        issue: 2277154
         desc: Add "IP Type" field to Query Builder with predefined values from IP_TYPE table
  */

  set serveroutput on;

  DECLARE
    filename varchar(10);
    res NUMBER;
  BEGIN
    filename := 'o250107a';
    res := update_begin_step(filename, '10.19.6');
    if res = 1 then
      Begin
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
      End;
    Else
      Begin
          dbms_output.put_line(concat('execute ', filename));
          -- ----------------------------------------------------------------------
          --                    Put all SQL statements here
          -- ----------------------------------------------------------------------

          BEGIN
                INSERT INTO Q_OP_GROUP (NAME, QUERY)
                VALUES ('ipTypeCode', 'SELECT TYPE_CODE AS "VAL" FROM IP_TYPE WHERE BUSINESS_UNIT IN (:buList) AND R_STATUS = ''A'' ORDER BY TYPE_ORDER, TYPE_CODE');
          EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                  NULL;
          END;

          BEGIN
                INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
                VALUES ((SELECT NVL(MAX(TO_NUMBER(ID)), 0) + 1 FROM Q_OPERATION), 'TEXT_CONTAINED_IN_LIST', 'ipTypeCode', 'col IN (snip)', 'choicemulti', 'T');
          EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                  NULL;
          END;

          BEGIN
                INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
                VALUES ((SELECT NVL(MAX(ID), 0) + 1 FROM Q_FIELD WHERE ID < 100000), 'IP_TYPE', 'IP_GROUP', 'text', 'IP_RECORD.TYPE_CODE', 'F');
          EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                  NULL;
          END;

          BEGIN
                INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
                VALUES ('IP', (SELECT ID FROM Q_FIELD WHERE DISPLAY_KEY = 'IP_TYPE'), 9, 'ipTypeCode', NULL, NULL);
          EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                  NULL;
          END;

          BEGIN
                INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
                VALUES ('IP', (SELECT ID FROM Q_FIELD WHERE DISPLAY_KEY = 'IP_TYPE'), 80, 'IP_GROUP', 'ipTypeCode', NULL, NULL);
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