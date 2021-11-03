/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/04/2021
   versions: 10.0.0.16
      issue: TWJ-6188
       desc: Add APPROVAL_STATUS in the RSK Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currId int
select @filename = 'm211104x'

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

        -- Entering 70 items in Q_FIELD and Q_TYPE_FIELDS and 12 fields in Q_TYPE_QUICKFIELD

        SET @currId = 1325;

      --  SET @qbOrder = 1;
	  	select @cnt = count(1) from q_field where id = @currId;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currId, 'APPROVAL_STATUS', 'RSK_APPR_GROUP', 'text', 'RSK_APPR.APPROVAL_STATUS', 'T');
        END;

        select @cnt = count(1) from q_type_fields where q_type = 'RSK' and q_field_id = @currId;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('RSK', @currId, 80, 'RSK_APPR_GROUP', 'text', NULL, NULL);
        END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
