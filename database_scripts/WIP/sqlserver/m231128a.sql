/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/31/2023
   versions: 10.18.1
      issue: 2016681
       desc: Add REMAINING_CONTAINER_QTY and REASON_FOR_ADJUSTMENT_MTSN in TCM Inventory, TCM Inventory Hist and TCM_TRANSACTION table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231128a'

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
	
        set @ex = dbo.columnExists('TCM_INVENTORY', 'REMAINING_CONTAINER_QTY');
        if @ex < 1
        begin
            ALTER TABLE TCM_INVENTORY ADD REMAINING_CONTAINER_QTY NUMERIC(14, 4);
        end;

        set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'REMAINING_CONTAINER_QTY');
        if @ex < 1
        begin
            ALTER TABLE TCM_INVENTORY_HIST ADD REMAINING_CONTAINER_QTY NUMERIC(14, 4);
        end;
		
		select @ex = count(1) from Q_FIELD where ID = 1416;
		if @ex < 1
        begin
			Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (1416, 'REMAINING_CONTAINER_QTY', 'TCM_INFO_GROUP', 'number', 'TCM_INVENTORY.REMAINING_CONTAINER_QTY', 'F');
		end;
		
		select @ex = count(1) from q_type_fields where q_field_id = 1416 and q_type = 'TCM';
		if @ex < 1
		BEGIN
		  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 1416, 31, 'TCM_INFO_GROUP', NULL, NULL, NULL);
		End;
		
		set @ex = dbo.columnExists('TCM_INVENTORY', 'REASON_FOR_ADJUSTMENT_MTSN');
        if @ex < 1
        begin
            ALTER TABLE TCM_INVENTORY ADD REASON_FOR_ADJUSTMENT_MTSN NUMERIC(18, 0) DEFAULT 0 WITH VALUES;
        end;

        set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'REASON_FOR_ADJUSTMENT_MTSN');
        if @ex < 1
        begin
            ALTER TABLE TCM_INVENTORY_HIST ADD REASON_FOR_ADJUSTMENT_MTSN NUMERIC(18, 0) DEFAULT 0 WITH VALUES;
        end;

        set @ex = dbo.columnExists('TCM_TRANSACTION', 'REMAINING_CONTAINER_QTY');
        IF @ex < 1
        begin
        ALTER TABLE TCM_TRANSACTION ADD REMAINING_CONTAINER_QTY NUMERIC(14, 4);
        end;
		


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go