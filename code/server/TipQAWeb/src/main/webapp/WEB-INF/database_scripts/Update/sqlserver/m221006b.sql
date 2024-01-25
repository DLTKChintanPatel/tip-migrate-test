/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 10/06/2022
   versions: 10.0.0.17
      issue: TWJ-8505
       desc: Add next and last operation data query options to SFE Query By Work Order
*/

DECLARE @filename varchar(10)
select @filename = 'm221006b'
DECLARE @res int

DECLARE @cnt int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SFE_WO' AND Q_FIELD_ID = 195;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES('SFE_WO', 195, 350, 'SFE_TI_GROUP', 'textfindmru', 'operationMRU', 'OperationFind');
    End;
	
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SFE_WO' AND Q_FIELD_ID = 196;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES('SFE_WO', 196, 351, 'SFE_TI_GROUP', 'number', NULL, NULL);
    End;
	
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SFE_WO' AND Q_FIELD_ID = 197;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES('SFE_WO', 197, 352, 'SFE_TI_GROUP', 'number', NULL, NULL);
    End;
	
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SFE_WO' AND Q_FIELD_ID = 198;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES('SFE_WO', 198, 353, 'SFE_TI_GROUP', 'textfindmru', 'operationMRU', 'OperationFind');
    End;
	
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SFE_WO' AND Q_FIELD_ID = 199;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES('SFE_WO', 199, 354, 'SFE_TI_GROUP', 'number', NULL, NULL);
    End;
	
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SFE_WO' AND Q_FIELD_ID = 200;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES('SFE_WO', 200, 355, 'SFE_TI_GROUP', 'number', NULL, NULL);
    End;
 
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go