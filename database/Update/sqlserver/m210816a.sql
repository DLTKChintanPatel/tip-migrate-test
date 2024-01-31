/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/16/2021
   versions: 10.0.0.16
      issue: TWJ-4605
       desc: Add SERIAL_NUMBER field in CH Process Query Builder and Quick Field
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210816a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

  select @cnt = count(1) from q_field where id = 1251;
  if @cnt < 1
  BEGIN
    INSERT INTO Q_FIELD(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1251, 'SERIAL_NUMBER', 'PROD_GROUP', 'text', 'CH_SERIAL_MASTER.SN', 'F');
  END;

  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1 WHERE Q_TYPE = 'CH' AND Q_ORDER > 46;

  select @cnt = count(1) from q_type_fields where q_type = 'CH' and q_field_id = 1251;
  if @cnt < 1
  BEGIN
    INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CH', 1251, 47);
  END;

  select @cnt = count(1) from q_join where join_table = 'CH_SERIAL_MASTER' and q_type = 'CH' and join_level = 1;
  if @cnt < 1
  BEGIN
    INSERT INTO Q_JOIN(JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('CH_SERIAL_MASTER', 'CH', 1, 'JOIN CH_SERIAL_MASTER ON CH_SERIAL_MASTER.CHSN = CH_IDENTIFICATION.CHSN AND CH_SERIAL_MASTER.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT');
  END;

  select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'CH' and Q_FIELD_ID = 1251;
  if @cnt < 1
  BEGIN
    INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CH', 1251, 5);
  END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go