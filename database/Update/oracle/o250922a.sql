/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 09/22/2025
   versions: 10.19.6
      issue: 2445402
       desc: Insert missing record for Piece Level Data Segment in SN_CUSTOM_DATA with populating value SN_TRANS_HIST_SNSN.
*/

  DECLARE
    filename VARCHAR2(10);
    res NUMBER;
    businessUnit VARCHAR2(3 CHAR);
    stepSn NUMBER;
    batchNumber VARCHAR2(3 CHAR);
    snCustDataPk NUMBER;
    snTransHistSnsn NUMBER;
    serialNum VARCHAR2(50);
    record_exists NUMBER;

  BEGIN
    filename := 'o250922a';
    res := update_begin_step(filename, '10.19.6');
    IF res = 1 THEN
      BEGIN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
      END;
    ELSE
      BEGIN
        dbms_output.put_line(concat('execute ', filename));
        -- ----------------------------------------------------------------------
        --            Put all SQL statements here
        -- ----------------------------------------------------------------------
        FOR rec IN (
              SELECT t.SNSN, t.BUSINESS_UNIT, t.BATCH_NUMBER, t.SN_CUSTOM_DATA_PK, t.SERIAL_NUM
              FROM SN_CUSTOM_DATA t
              LEFT JOIN SN_CUSTOM_DATA B
                  ON
                  t.ELEMENT_ID = B.ELEMENT_ID
                  AND
                      t.SCREEN_NAME = B.SCREEN_NAME
                  AND
                      t.BUSINESS_UNIT = B.BUSINESS_UNIT
                  AND
                      t.SNSN = B.SNSN
                  AND
                      ((t.SERIAL_NUM = B.SERIAL_NUM)
                      OR (t.SERIAL_NUM IS NULL
                          OR t.SERIAL_NUM = ''))
                  AND
                      ((t.PIECE_SEQUENCE = B.PIECE_SEQUENCE)
                      OR (t.PIECE_SEQUENCE IS NULL))
                  AND
                      ((t.BATCH_NUMBER = B.BATCH_NUMBER)
                      OR (t.BATCH_NUMBER IS NULL
                          AND B.BATCH_NUMBER IS NULL))
                  AND
                      t.REVISION < B.REVISION
              WHERE B.REVISION IS NULL
              AND t.SERIAL_NUM IS NOT NULL
              AND t.SNSN <> 0
              AND t.SN_TRANS_HIST_SNSN = 0
              
        ) LOOP
              BEGIN
                  stepSn := rec.SNSN;
                  businessUnit := rec.BUSINESS_UNIT;
                  batchNumber := rec.BATCH_NUMBER;
                  snCustDataPk := rec.SN_CUSTOM_DATA_PK;
                  serialNum := rec.SERIAL_NUM;
                  -- One record will be fetched in the correct scenario. Use MIN to maintain consistency so that count() can be applied.
                  SELECT COUNT(*), MIN(sth.SNSN)
                  INTO record_exists, snTransHistSnsn
                  FROM SN_TRANS_HIST sth
                  LEFT JOIN G_WORK_ORDER_OPERATION_STEPS gwos ON
                  sth.WORK_ORDER = gwos.WORK_ORDER
                  AND sth.OPERATION = gwos.OPERATION_CODE
                  AND sth.BUSINESS_UNIT = gwos.BUSINESS_UNIT
                  WHERE sth.BATCH_NUMBER = batchNumber
                  AND (sth.SERIALNUM IS NULL OR sth.SERIALNUM = serialNum)
                  AND gwos.STEP_SN = stepSn;

                  IF record_exists > 0 THEN
                      INSERT INTO SN_CUSTOM_DATA (
                          TEXT_VALUE, NUMBER_VALUE, DATE_VALUE, TEXT_MTSN, ATTACHMENT_GRP,
                          START_TIME, END_TIME, ELAPSED_TIME, WHO_MODIFIED, DATE_MODIFIED,
                          REVISION, SNSN, G_UI_ELEMENTS_FK, ELEMENT_ID, BUSINESS_UNIT,
                          SN_TRANS_HIST_SNSN, SERIAL_NUM, SCREEN_NAME, BATCH_NUMBER,
                          R_STATUS, PIECE_SEQUENCE
                      )
                      SELECT
                          t.TEXT_VALUE, t.NUMBER_VALUE, t.DATE_VALUE, t.TEXT_MTSN, t.ATTACHMENT_GRP,
                          t.START_TIME, t.END_TIME, t.ELAPSED_TIME, 'SYSTEM' as WHO_MODIFIED,
                          SYSDATE as DATE_MODIFIED, 1 as REVISION, 0 as SNSN, t.G_UI_ELEMENTS_FK,
                          t.ELEMENT_ID, t.BUSINESS_UNIT, snTransHistSnsn, t.SERIAL_NUM, t.SCREEN_NAME,
                          t.BATCH_NUMBER, 'A' as R_STATUS, t.PIECE_SEQUENCE
                      FROM SN_CUSTOM_DATA t
                      WHERE t.SN_CUSTOM_DATA_PK = snCustDataPk;
                  END IF;

              END;
        END LOOP;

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