/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/16/2021
   versions: 10.0.0.16
      issue: TWJ-4605
       desc: Add SERIAL_NUMBER field in CH Process Query Builder and Quick Field
*/

DECLARE
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210816a';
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
      INSERT INTO Q_FIELD(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1251, 'SERIAL_NUMBER', 'PROD_GROUP', 'text', 'CH_SERIAL_MASTER.SN', 'F');
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
    END;

    UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1 WHERE Q_TYPE = 'CH' AND Q_ORDER > 46;

    BEGIN
      INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CH', 1251, 47);
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
    END;

    BEGIN
      INSERT INTO Q_JOIN(JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('CH_SERIAL_MASTER', 'CH', 1, 'JOIN CH_SERIAL_MASTER ON CH_SERIAL_MASTER.CHSN = CH_IDENTIFICATION.CHSN AND CH_SERIAL_MASTER.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT');
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
    END;

    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CH', 1251, 5);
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
