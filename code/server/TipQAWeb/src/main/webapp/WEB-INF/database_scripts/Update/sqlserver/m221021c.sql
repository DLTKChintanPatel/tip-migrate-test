/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/21/2022
   versions: 10.0.0.17
   issue: TWJ-8118
   desc: Add new elements in Q_FIELD, Q_TYPE_FIELDS, Q_TYPE_QUICKFIELD, Q_CHOICE, Q_OPERATION, Q_OP_GROUP table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @nextId int

select @filename = 'm221021c'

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


    SELECT @nextId = 1388;

        --  Enter  values in Q_FIELD

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = @nextId;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) 
        values (@nextId, 'PARENT_INVENTORY_ITEM_NUMBER', 'TCM_INFO_GROUP', 'text', 'TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = @nextId + 1;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) 
        values (@nextId + 1, 'PARENT_INVENTORY_ITEM_NUMBER', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = @nextId + 2;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) 
        values (@nextId + 2, 'PARENT_INVENTORY_ITEM_NUMBER', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER');
    END;

    


        --  Enter  values in Q_TYPE_FIELDS

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM' AND Q_FIELD_ID = @nextId;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
            values ('TCM', @nextId, 27, 'TCM_INFO_GROUP', 'text');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_VIEW_TRANS' AND Q_FIELD_ID = @nextId + 1;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
            values ('TCM_VIEW_TRANS', @nextId + 1, 25, 'TCM_VIEW_TRANS_INFO_GROUP', 'text');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID = @nextId + 2;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
            values ('IM_VIEW_ALLOC', @nextId + 2, 30, 'IM_VIEW_ALLOC_INFO_GROUP', 'text');
    End;

        -- Enter  values in quickfield

    SELECT @cnt = count(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'TCM' AND Q_FIELD_ID = @nextId;
    if @cnt < 1
    BEGIN
        Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        values('TCM', @nextId, 9, 'text', NULL, NULL);
    END;

    SELECT @cnt = count(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'TCM_VIEW_TRANS' AND Q_FIELD_ID = @nextId + 1;
    if @cnt < 1
    BEGIN
        Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        values('TCM_VIEW_TRANS', @nextId + 1, 10, 'text', NULL, NULL);
    END;

    SELECT @cnt = count(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID = @nextId + 2;
    if @cnt < 1
    BEGIN
        Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        values('IM_VIEW_ALLOC', @nextId + 2, 6, 'text', NULL, NULL);
    END;
  

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch FROM running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
