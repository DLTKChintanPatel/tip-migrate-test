/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/13/2021
   versions: 10.0.0.16
      issue: TWJ-5842
       desc: Add Query Builder item CM_APPR.PRESP and CM_TASK_PLAN.COMPLETED_BY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currQFieldId int
select @filename = 'm211013s'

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
    SET @currQFieldId = 1319;
	
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1 WHERE Q_ORDER > 33 AND Q_TYPE = 'CM';

    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'RESPONSIBLE_APPRO', 'CM_APPR_GROUP', 'text', 'CM_APPR.PRESP', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 34, 'CM_APPR_GROUP', 'text', NULL, NULL);
    END;
	
	
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1 WHERE Q_ORDER > 40 AND Q_TYPE = 'CM';

	SET @currQFieldId = @currQFieldId + 1;

    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'COMPLETED_BY', 'CM_TASK_GROUP', 'text', 'CM_TASK_PLAN.COMPLETED_BY', 'F');
    END;

    select @cnt = count(1) from q_type_fields where q_type = 'CM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CM', @currQFieldId, 41, 'APQ_TASK_GROUP', 'text', NULL, NULL);
    END;
     
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
