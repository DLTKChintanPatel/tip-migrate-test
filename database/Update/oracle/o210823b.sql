/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/23/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Fixing FME Query Builder forms
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o210823b';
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

	  UPDATE Q_FIELD SET DISPLAY_KEY = 'MANUFACTURER_PART_NUMBER' where ID = 1114;
      
      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	    VALUES (1253, 'DATE_EXTENDED', 'FME_INFO_GROUP', 'date', 'FME_RECORD.FME_EXTENSION', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES (1254, 'DATE_NEXT_ESCALATION_DUE', 'FME_INFO_GROUP', 'date', 'FME_RECORD.NEXT_ESC_DATE', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      SELECT COUNT(1) INTO CNT FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'FME' and Q_FIELD_ID = 1107 and Q_ORDER > 9;
      IF CNT < 1 THEN
        BEGIN
          update q_type_fields set q_order = q_order + 2 where q_type = 'FME' and q_order > 7;
        END;
      END IF;

      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	    VALUES ('FME', 1253, 8, 'FME_INFO_GROUP', 'date');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	    VALUES ('FME', 1254, 9, 'FME_INFO_GROUP', 'date');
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
