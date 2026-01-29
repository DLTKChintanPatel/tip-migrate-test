/*
       Quality Database Modification SQL Script
       Copyright (C) TIP Technologies, Inc. 1989-2025
        mods by: Pranay Rane
           date: 18/12/2025
       versions: 10.20
          issue: Bug 2528591: The column for 'Approval/Rejection Reason' is missing from CH_APPR, DM_APPR, and NC_APPR
           desc: The column for 'Approval/Rejection Reason' is missing from CH_APPR, DM_APPR, and NC_APPR
     New Fields: APPR_REJECT_REASON, APPR_REJECT_COMMENT_MTSN to NC_APPR, CH_APPR, DM_APPR
                 REQ_APPR_REJECT_REASON, REQ_APPR_REJECT_COMMENT to NC_TYPE_EXT, NC_TYPE_EXT_HIST, CH_TYPE_EXT, DM_TYPE_EXT, DM_TYPE_EXT_HIST
    */

  SET SERVEROUTPUT ON;

  DECLARE
      filename varchar(10);
      res NUMBER;
      column_exists EXCEPTION;
      PRAGMA EXCEPTION_INIT(column_exists, -1430);
  BEGIN
      filename := 'o251218a';
      res := update_begin_step(filename, '10.20');
      if res = 1 then
          Begin
              dbms_output.put_line(concat('skipped ', filename));
              RETURN;
          End;
      Else
          Begin
              dbms_output.put_line(concat('execute ', filename));
              -- ========================================================================
              -- NONCONFORMANCE (NC) TABLES
              -- ========================================================================

              -- NC_APPR: Add approval rejection fields
              BEGIN
                  EXECUTE IMMEDIATE 'ALTER TABLE NC_APPR ADD (
                      APPR_REJECT_REASON VARCHAR2(50),
                      APPR_REJECT_COMMENT_MTSN NUMBER(10)
                  )';
                  DBMS_OUTPUT.PUT_LINE('NC_APPR: Added APPR_REJECT_REASON and APPR_REJECT_COMMENT_MTSN');
              EXCEPTION
                  WHEN OTHERS THEN
                      IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
                          DBMS_OUTPUT.PUT_LINE('NC_APPR: Columns already exist, skipping');
                      ELSE
                          RAISE;
                      END IF;
              END;

              -- NC_TYPE_EXT: Add validation config fields
              BEGIN
                  EXECUTE IMMEDIATE 'ALTER TABLE NC_TYPE_EXT ADD (
                      REQ_APPR_REJECT_REASON VARCHAR2(1) DEFAULT ''N'' NOT NULL,
                      REQ_APPR_REJECT_COMMENT VARCHAR2(1) DEFAULT ''N'' NOT NULL
                  )';
                  DBMS_OUTPUT.PUT_LINE('NC_TYPE_EXT: Added REQ_APPR_REJECT_REASON and REQ_APPR_REJECT_COMMENT');
              EXCEPTION
                  WHEN OTHERS THEN
                      IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
                          DBMS_OUTPUT.PUT_LINE('NC_TYPE_EXT: Columns already exist, skipping');
                      ELSE
                          RAISE;
                      END IF;
              END;

              -- NC_TYPE_EXT_HIST: Add validation config fields
              BEGIN
                  EXECUTE IMMEDIATE 'ALTER TABLE NC_TYPE_EXT_HIST ADD (
                      REQ_APPR_REJECT_REASON VARCHAR2(1) DEFAULT ''N'' NOT NULL,
                      REQ_APPR_REJECT_COMMENT VARCHAR2(1) DEFAULT ''N'' NOT NULL
                  )';
                  DBMS_OUTPUT.PUT_LINE('NC_TYPE_EXT_HIST: Added REQ_APPR_REJECT_REASON and REQ_APPR_REJECT_COMMENT');
              EXCEPTION
                  WHEN OTHERS THEN
                      IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
                          DBMS_OUTPUT.PUT_LINE('NC_TYPE_EXT_HIST: Columns already exist, skipping');
                      ELSE
                          RAISE;
                      END IF;
              END;

              -- ========================================================================
              -- COMPLAINT HANDLING (CH) TABLES
              -- ========================================================================

              -- CH_APPR: Add approval rejection fields
              BEGIN
                  EXECUTE IMMEDIATE 'ALTER TABLE CH_APPR ADD (
                      APPR_REJECT_REASON VARCHAR2(50),
                      APPR_REJECT_COMMENT_MTSN NUMBER(10)
                  )';
                  DBMS_OUTPUT.PUT_LINE('CH_APPR: Added APPR_REJECT_REASON and APPR_REJECT_COMMENT_MTSN');
              EXCEPTION
                  WHEN OTHERS THEN
                      IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
                          DBMS_OUTPUT.PUT_LINE('CH_APPR: Columns already exist, skipping');
                      ELSE
                          RAISE;
                      END IF;
              END;

              -- CH_TYPE_EXT: Add validation config fields
              BEGIN
                  EXECUTE IMMEDIATE 'ALTER TABLE CH_TYPE_EXT ADD (
                      REQ_APPR_REJECT_REASON VARCHAR2(1) DEFAULT ''N'' NOT NULL,
                      REQ_APPR_REJECT_COMMENT VARCHAR2(1) DEFAULT ''N'' NOT NULL
                  )';
                  DBMS_OUTPUT.PUT_LINE('CH_TYPE_EXT: Added REQ_APPR_REJECT_REASON and REQ_APPR_REJECT_COMMENT');
              EXCEPTION
                  WHEN OTHERS THEN
                      IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
                          DBMS_OUTPUT.PUT_LINE('CH_TYPE_EXT: Columns already exist, skipping');
                      ELSE
                          RAISE;
                      END IF;
              END;

              -- ========================================================================
              -- DOCUMENT MANAGEMENT (DM) TABLES
              -- ========================================================================

              -- DM_APPR: Add approval rejection fields
              BEGIN
                  EXECUTE IMMEDIATE 'ALTER TABLE DM_APPR ADD (
                      APPR_REJECT_REASON VARCHAR2(50),
                      APPR_REJECT_COMMENT_MTSN NUMBER(10)
                  )';
                  DBMS_OUTPUT.PUT_LINE('DM_APPR: Added APPR_REJECT_REASON and APPR_REJECT_COMMENT_MTSN');
              EXCEPTION
                  WHEN OTHERS THEN
                      IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
                          DBMS_OUTPUT.PUT_LINE('DM_APPR: Columns already exist, skipping');
                      ELSE
                          RAISE;
                      END IF;
              END;

              -- DM_TYPE_EXT: Add validation config fields
              BEGIN
                  EXECUTE IMMEDIATE 'ALTER TABLE DM_TYPE_EXT ADD (
                      REQ_APPR_REJECT_REASON VARCHAR2(1) DEFAULT ''N'' NOT NULL,
                      REQ_APPR_REJECT_COMMENT VARCHAR2(1) DEFAULT ''N'' NOT NULL
                  )';
                  DBMS_OUTPUT.PUT_LINE('DM_TYPE_EXT: Added REQ_APPR_REJECT_REASON and REQ_APPR_REJECT_COMMENT');
              EXCEPTION
                  WHEN OTHERS THEN
                      IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
                          DBMS_OUTPUT.PUT_LINE('DM_TYPE_EXT: Columns already exist, skipping');
                      ELSE
                          RAISE;
                      END IF;
              END;

              -- DM_TYPE_EXT_HIST: Add validation config fields
              BEGIN
                  EXECUTE IMMEDIATE 'ALTER TABLE DM_TYPE_EXT_HIST ADD (
                      REQ_APPR_REJECT_REASON VARCHAR2(1) DEFAULT ''N'' NOT NULL,
                      REQ_APPR_REJECT_COMMENT VARCHAR2(1) DEFAULT ''N'' NOT NULL
                  )';
                  DBMS_OUTPUT.PUT_LINE('DM_TYPE_EXT_HIST: Added REQ_APPR_REJECT_REASON and REQ_APPR_REJECT_COMMENT');
              EXCEPTION
                  WHEN OTHERS THEN
                      IF SQLCODE = -1430 OR SQLCODE = -1439 THEN
                          DBMS_OUTPUT.PUT_LINE('DM_TYPE_EXT_HIST: Columns already exist, skipping');
                      ELSE
                          RAISE;
                      END IF;
              END;

              -- ========================================================================
              -- This EXECUTE MUST be here to prevent this batch from running again
              -- ========================================================================
              update_end_step(filename);
              DBMS_OUTPUT.PUT_LINE('');
              DBMS_OUTPUT.PUT_LINE('Script completed successfully.');
              commit;

          end;
      End If;
  END;
  /

  Exit;