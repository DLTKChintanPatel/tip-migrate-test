/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/23/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Fixing FME Approval Query Builder forms
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210823a'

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

  select @cnt = count(1) from q_field where id = 1252;
  if @cnt < 1
  BEGIN
    INSERT INTO Q_FIELD(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	VALUES (1252, 'APPROVAL_STATUS', 'FME_APPR_GROUP', 'docApprStat', 'FME_APPR.APPROVAL_STATUS', 'T');
  END;
  
  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 68 WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = 1166;

  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 70 WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = 1168;

  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 71 WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = 1169;

  select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = 1252;
  if @cnt < 1
  BEGIN
    INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	VALUES ('FME', 1252, 67, 'FME_APPR_GROUP', 'docApprStat');
  END;

  select @cnt = count(1) from q_type_fields where q_type = 'FME' and q_field_id = 1252;
  if @cnt < 1
  BEGIN
    INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
	VALUES ('FME', 1167, 69, 'FME_APPR_GROUP', 'date');
  END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go