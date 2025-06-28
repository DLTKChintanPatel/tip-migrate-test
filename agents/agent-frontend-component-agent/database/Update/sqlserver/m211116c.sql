/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/16/2021
   versions: 10.0.0.16
      issue: TWJ-6015
       desc: Add DATE_RELEASED to sfe query builder for both WO and TI
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @currQFieldId int
select @filename = 'm211116c'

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

    SET @currQFieldId = 1325;

    select @ex = count(1) from q_field where id = @currQFieldId;
    if @ex < 1
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currQFieldId, 'DATE_RELEASED', 'SFE_WO_GROUP', 'date', 'G_WORK_ORDERS.JOBDATE', 'F');
        END;

    select @ex = count(1) from q_type_fields where q_type = 'SFE_WO' and q_field_id = @currQFieldId;
    if @ex < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('SFE_WO', @currQFieldId, 310, 'date', NULL, NULL);
        END; 

    select @ex = count(1) from q_type_fields where q_type = 'SFE_TI' and q_field_id = @currQFieldId;
    if @ex < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('SFE_TI', @currQFieldId, 270, 'date', NULL, NULL);
        END; 
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go