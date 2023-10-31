/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/31/2023
   versions: 10.18
      issue: 1878121
       desc: Setting MRP_ROUT_REV size to 20 characters for the tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm311023a'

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
	-- table: G_MANUFACTURING_PLAN
	set @cnt = dbo.columnExists('G_MANUFACTURING_PLAN', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE G_MANUFACTURING_PLAN ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;

	-- table: G_MANUFACTURING_PLAN_AUDIT
	set @cnt = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;

	-- table: G_WORK_ORDERS
	set @cnt = dbo.columnExists('G_WORK_ORDERS', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE G_WORK_ORDERS ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;

	-- table: G_WORK_ORDERS_AUDIT
	set @cnt = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;

	-- table: SN_SPEC_INSTRUCTIONS
	set @cnt = dbo.columnExists('SN_SPEC_INSTRUCTIONS', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE SN_SPEC_INSTRUCTIONS ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;

	-- table: STG_ROUTE_CODE
	set @cnt = dbo.columnExists('STG_ROUTE_CODE', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE STG_ROUTE_CODE ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;

	-- table: STG_WORK_ORDER
	set @cnt = dbo.columnExists('STG_WORK_ORDER', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE STG_WORK_ORDER ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;

	-- table: STG_WORK_ORDER_ROUTE_HEADER
	set @cnt = dbo.columnExists('STG_WORK_ORDER_ROUTE_HEADER', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;

	-- MRP_ROUTE_REV column is in an index in G_ROUTE_CODE. Dropping the index and creating it again after changing the column, to avoid unwanted issues.
	SET @cnt = dbo.indexExists('G_ROUTE_CODE', 'G_ROUTE_CODE001');
    IF @cnt > 0
    BEGIN
        DROP INDEX G_ROUTE_CODE.G_ROUTE_CODE001;
    END;
   	set @cnt = dbo.columnExists('G_ROUTE_CODE', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE G_ROUTE_CODE ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;
    SET @cnt = dbo.indexExists('G_ROUTE_CODE', 'G_ROUTE_CODE001');
    IF @cnt < 1
    BEGIN
        CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE);
    END;
   
   	-- MRP_ROUTE_REV column is in an index in G_ROUTE_OPERATION_STEPS. Dropping the index and creating it again after changing the column, to avoid unwanted issues.
   	SET @cnt = dbo.indexExists('G_ROUTE_OPERATION_STEPS', 'G_ROUTE_OPERATION_STEPS001');
    IF @cnt > 0
    BEGIN
        DROP INDEX G_ROUTE_OPERATION_STEPS.G_ROUTE_OPERATION_STEPS001;
    END;
   	set @cnt = dbo.columnExists('G_ROUTE_OPERATION_STEPS', 'MRP_ROUTE_REV');
	if @cnt > 0
	begin
		ALTER TABLE G_ROUTE_OPERATION_STEPS ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
	end;
    SET @cnt = dbo.indexExists('G_ROUTE_OPERATION_STEPS', 'G_ROUTE_OPERATION_STEPS001');
    IF @cnt < 1
    BEGIN
        CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, ROUTE_REV, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
--	execute update_end_step @p_update_filename = @filename;
End
--GO