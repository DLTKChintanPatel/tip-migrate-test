/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/23/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Fixing FME Approval Query Builder forms
*/

DECLARE
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210823a';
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
        INSERT INTO Q_FIELD(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	    VALUES (1252, 'APPROVAL_STATUS', 'FME_APPR_GROUP', 'docApprStat', 'FME_APPR.APPROVAL_STATUS', 'T');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      UPDATE Q_TYPE_FIELDS SET Q_ORDER = 68 WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = 1166;
    
      UPDATE Q_TYPE_FIELDS SET Q_ORDER = 70 WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = 1168;
    
      UPDATE Q_TYPE_FIELDS SET Q_ORDER = 71 WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = 1169;

      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	    VALUES ('FME', 1252, 67, 'FME_APPR_GROUP', 'docApprStat');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	    VALUES ('FME', 1167, 69, 'FME_APPR_GROUP', 'date');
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
