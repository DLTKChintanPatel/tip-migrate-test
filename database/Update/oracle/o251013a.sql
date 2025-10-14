/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Sandesh
       date: 10/13/2025
   versions: 10.20
      issue: Bug 2329182
       desc: Add RSK_APPR.PRESP field to query builder for RSK Approval filtering
*/

DECLARE
  filename varchar2(10);
  res number;
  cnt number;
  currQFieldId number;
BEGIN
  filename := 'o251013a';

  res := update_begin_step(p_update_filename => filename, p_version => '10.20');
  if res = 1 then
    DBMS_OUTPUT.PUT_LINE('skipped ' || filename);
    RETURN;
  else
    DBMS_OUTPUT.PUT_LINE('execute ' || filename);
    ----------------------------------------------------------------------
    --			Put all SQL statements here
    ----------------------------------------------------------------------
    currQFieldId := 1441;

    -- Add RSK_APPR.PRESP field to Q_FIELD table
    select count(1) into cnt from q_field where id = currQFieldId;
    if cnt < 1 then
      BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(currQFieldId, 'RESPONSIBLE_APPRO', 'RSK_APPR_GROUP', 'textfind', 'RSK_APPR.PRESP', 'F');
      END;
    end if;

    -- Add RSK_APPR.PRESP field to Q_TYPE_FIELDS for RSK query type
    select count(1) into cnt from q_type_fields where q_type = 'RSK' and q_field_id = currQFieldId;
    if cnt < 1 then
      BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('RSK', currQFieldId, 40, 'RSK_APPR_GROUP', 'textfind', NULL, 'approvalFindForm');
      END;
    end if;

    -- Update Q_ORDER for existing fields to make room
    UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
    WHERE Q_TYPE = 'RSK' AND Q_ORDER >= 40 AND Q_FIELD_ID != currQFieldId;

    ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    ----------------------------------------------------------------------
    update_end_step(p_update_filename => filename);
    commit;
  end if;
END;
/
