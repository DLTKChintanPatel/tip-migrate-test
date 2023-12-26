/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 12/26/2023
   versions: 10.18
      issue: 2016681
       desc: Add new columns in IM_MATERIAL_ALLOCATION table and add new query builder fields for View Allocation screen.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231226b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'INV_ABBREV');
        if @ex < 1
        begin
            ALTER TABLE IM_MATERIAL_ALLOCATION ADD INV_ABBREV NVARCHAR(20);
        end;

        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'WAREHOUSE');
        if @ex < 1
        begin
        ALTER TABLE IM_MATERIAL_ALLOCATION ADD WAREHOUSE NVARCHAR(8);
        end;

        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'CUSTOMER_CODE');
        if @ex < 1
        begin
        ALTER TABLE IM_MATERIAL_ALLOCATION ADD CUSTOMER_CODE NVARCHAR(20);
        end;

        set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'TRANSACTION_TYPE');
        if @ex < 1
        begin
        ALTER TABLE IM_MATERIAL_ALLOCATION ADD TRANSACTION_TYPE NVARCHAR(1);
        end;

        select @ex = count(1) from Q_FIELD where ID = 1417;
        if @ex < 1
        begin
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (1417, 'INV_ABBREV', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.INV_ABBREV', 'F');
        end;

        select @ex = count(1) from q_type_fields where q_field_id = 1417 and q_type = 'IM_VIEW_ALLOC';
        if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1417, 31, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        End;

        select @ex = count(1) from Q_FIELD where ID = 1418;
        if @ex < 1
        begin
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (1418, 'WAREHOUSE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.WAREHOUSE', 'F');
        end;

        select @ex = count(1) from q_type_fields where q_field_id = 1418 and q_type = 'IM_VIEW_ALLOC';
        if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1418, 32, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        End;

        select @ex = count(1) from Q_FIELD where ID = 1419;
        if @ex < 1
        begin
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (1419, 'CUSTOMER_CODE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.CUSTOMER_CODE', 'F');
        end;

        select @ex = count(1) from q_type_fields where q_field_id = 1419 and q_type = 'IM_VIEW_ALLOC';
        if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1419, 33, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        End;

        select @ex = count(1) from Q_FIELD where ID = 1420;
        if @ex < 1
        begin
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (1420, 'TRANSACTION_TYPE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.TRANSACTION_TYPE', 'F');
        end;

        select @ex = count(1) from q_type_fields where q_field_id = 1420 and q_type = 'IM_VIEW_ALLOC';
        if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1420, 34, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        End;

        select @ex = count(1) from Q_FIELD where ID = 1421;
        if @ex < 1
        begin
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (1421, 'REASON_CODE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.REASON_CODE', 'F');
        end;

        select @ex = count(1) from q_type_fields where q_field_id = 1421 and q_type = 'IM_VIEW_ALLOC';
        if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1421, 35, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go