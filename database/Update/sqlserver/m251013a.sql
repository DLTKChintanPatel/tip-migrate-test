/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Sandesh
       date: 10/13/2025
   versions: 10.20
      issue: Bug 2329182
       desc: Add RSK_APPR.PRESP field to query builder for RSK Approval filtering
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currQFieldId int
select @filename = 'm251013a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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
    SET @currQFieldId = 1441;

	-- Add RSK_APPR.PRESP field to Q_FIELD table
    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'RESPONSIBLE_APPRO', 'RSK_APPR_GROUP', 'textfind', 'RSK_APPR.PRESP', 'F');
    END;

	-- Add RSK_APPR.PRESP field to Q_TYPE_FIELDS for RSK query type
    select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('RSK', @currQFieldId, 40, 'RSK_APPR_GROUP', 'textfind', NULL, 'approvalFindForm');
    END;

	-- Update Q_ORDER for existing fields to make room
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	WHERE Q_TYPE = 'RSK' AND Q_ORDER >= 40 AND Q_FIELD_ID != @currQFieldId;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
