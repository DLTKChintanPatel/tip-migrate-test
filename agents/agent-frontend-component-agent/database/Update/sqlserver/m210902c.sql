/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 09/02/2021
   versions: 10.0.0.16
      issue: TWJ-5889
       desc: Adding fields to query build so dashboard can query
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210902c'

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
	
	select @cnt = count(1) from Q_FIELD where ID = 1255
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (1255, 'RESPONSIBLE_APPRO', 'APQ_APPR_GROUP', 'text', 'APQ_APPR.PRESP', 'F');
	END;

    select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = 1255
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	  VALUES ('APQ', 1255, 61, 'APQ_APPR_GROUP', 'text');
	END;

	select @cnt = count(1) from Q_FIELD where ID = 1256
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (1256, 'RESPONSIBLE_APPRO', 'FME_APPR_GROUP', 'text', 'FME_APPR.PRESP', 'F');
	END;

    select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = 1256
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	  VALUES ('FME', 1256, 71, 'FME_APPR_GROUP', 'text');
	END;
	
	select @cnt = count(1) from Q_FIELD where ID = 1257
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (1257, 'RESPONSIBLE_APPRO', 'RSK_APPR_GROUP', 'text', 'RSK_APPR.PRESP', 'F');
	END;

    select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = 1257
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	  VALUES ('RSK', 1257, 71, 'RSK_APPR_GROUP', 'test');
	END;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go