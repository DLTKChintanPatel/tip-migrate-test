/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/15/2022
    versions: 10.0.0.17
      issue: TWJ-6145
       desc: Add Routing Number column in MFG Plan and work order
            Insert Route Number in MFG Plan Query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @currQFieldId int
DECLARE @currQbOrderId int
select @filename = 'm220215a'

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

        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'ROUTE_NUMBER');
		if @ex < 1
        begin
			ALTER TABLE G_MANUFACTURING_PLAN ADD ROUTE_NUMBER numeric(10,0) NOT NULL DEFAULT '1' WITH VALUES;
        end;

        set @ex = dbo.columnExists('G_WORK_ORDERS', 'ROUTE_NUMBER');
		if @ex < 1
        begin
			ALTER TABLE G_WORK_ORDERS ADD ROUTE_NUMBER numeric(10,0) DEFAULT '1' WITH VALUES;
        end;

        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'ROUTE_NUMBER');
		if @ex < 1
        begin
			ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD ROUTE_NUMBER numeric(10,0) NOT NULL DEFAULT '1' WITH VALUES;
        end;

        set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'ROUTE_NUMBER');
		if @ex < 1
        begin
			ALTER TABLE G_WORK_ORDERS_AUDIT ADD ROUTE_NUMBER numeric(10,0) DEFAULT '1' WITH VALUES;
        end;
		
        SET @currQFieldId = 1339;
        SET @currQbOrderId = 18;


        select @ex = count(1) from q_field where id = @currQFieldId;
        if @ex < 1
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(@currQFieldId, 'ROUTING_NUMBER', 'MANUFACTURING_PLAN_INFO_FIELDS', 'number', 'G_MANUFACTURING_PLAN.ROUTE_NUMBER', 'F');
        END;

        select @ex = count(1) from q_type_fields where q_type = 'MANUFAC_PLAN' and q_field_id = @currQFieldId;
        if @ex < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('MANUFAC_PLAN', @currQFieldId, @currQbOrderId, 'MANUFACTURING_PLAN_INFO_FIELDS', 'number', NULL, NULL);
        END;
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go