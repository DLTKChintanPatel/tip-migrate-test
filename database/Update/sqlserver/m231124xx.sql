/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
    date: 11/04/2023
    versions: 10.18
    issue: TFS-1980117
    desc: Add new columns FLOW_OVER_SUPPLIER, FLOW_OVER_PART_NUMBER, FLOW_OVER_CONTRACT, FLOW_OVER_PROJECT, FLOW_OVER_PO_NUMBER, 
        FLOW_OVER_PRODUCT_GROUP, FLOW_OVER_PROGRAM_CODE, FLOW_OVER_PLANNER, FLOW_OVER_CUSTOMER, FLOW_OVER_PRODUCT_SUB_GROUP, 
        FLOW_OVER_MANUFACTURER_PART_NUMBER, FLOW_OVER_PART_CRITICALITY, FLOW_OVER_SALES_ORDER_NUMBER, FLOW_OVER_SALES_ORDER_LINE_NUMBER, 
        FLOW_OVER_SITE_CODE, FLOW_OVER_BUYER, FLOW_OVER_PRIORITY, FLOW_OVER_RELEASE_NUMBER, FLOW_OVER_PART_REVISION, FLOW_OVER_COMMODITY_CODE, 
        FLOW_OVER_RELEASE, FLOW_OVER_SUMMARY, FLOW_OVER_END_USE_PART_MODEL_NUMBER, FLOW_OVER_PART_DESCRIPTION, FLOW_OVER_PO_LINE_NUMBER, 
        FLOW_OVER_CHANGE_DESCRIPTION to CM_TYPE and CM_TYPE_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231124xx'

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

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_SUPPLIER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_SUPPLIER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_SUPPLIER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SUPPLIER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PART_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PART_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PART_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PART_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_CONTRACT');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_CONTRACT NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_CONTRACT');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_CONTRACT NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PROJECT');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PROJECT NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PROJECT');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PROJECT NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PO_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PO_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PO_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PO_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PRODUCT_GROUP');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PRODUCT_GROUP NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PRODUCT_GROUP');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PRODUCT_GROUP NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PROGRAM_CODE');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PROGRAM_CODE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PROGRAM_CODE');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PROGRAM_CODE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PLANNER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PLANNER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PLANNER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PLANNER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_CUSTOMER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_CUSTOMER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_CUSTOMER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_CUSTOMER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PRODUCT_SUB_GROUP');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PRODUCT_SUB_GROUP NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PRODUCT_SUB_GROUP');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PRODUCT_SUB_GROUP NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_MANUFACTURER_PART_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_MANUFACTURER_PART_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_MANUFACTURER_PART_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_MANUFACTURER_PART_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PART_CRITICALITY');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PART_CRITICALITY NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PART_CRITICALITY');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PART_CRITICALITY NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_SALES_ORDER_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_SALES_ORDER_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_SALES_ORDER_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SALES_ORDER_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_SALES_ORDER_LINE_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_SALES_ORDER_LINE_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_SALES_ORDER_LINE_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SALES_ORDER_LINE_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_SITE_CODE');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_SITE_CODE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_SITE_CODE');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SITE_CODE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_BUYER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_BUYER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_BUYER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_BUYER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PRIORITY');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PRIORITY NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PRIORITY');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PRIORITY NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_RELEASE_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_RELEASE_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_RELEASE_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_RELEASE_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PART_REVISION');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PART_REVISION NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PART_REVISION');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PART_REVISION NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_COMMODITY_CODE');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_COMMODITY_CODE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_COMMODITY_CODE');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_COMMODITY_CODE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_RELEASE');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_RELEASE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_RELEASE');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_RELEASE NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_SUMMARY');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_SUMMARY NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_SUMMARY');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_SUMMARY NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_END_USE_PART_MODEL_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_END_USE_PART_MODEL_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_END_USE_PART_MODEL_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_END_USE_PART_MODEL_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PART_DESCRIPTION');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PART_DESCRIPTION NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PART_DESCRIPTION');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PART_DESCRIPTION NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_PO_LINE_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_PO_LINE_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_PO_LINE_NUMBER');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_PO_LINE_NUMBER NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;

    set @ex = dbo.columnExists('CM_TYPE', 'FLOW_OVER_CHANGE_DESCRIPTION');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE ADD FLOW_OVER_CHANGE_DESCRIPTION NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;
    set @ex = dbo.columnExists('CM_TYPE_HIST', 'FLOW_OVER_CHANGE_DESCRIPTION');
    if @ex < 1
    begin
        ALTER TABLE CM_TYPE_HIST ADD FLOW_OVER_CHANGE_DESCRIPTION NVARCHAR(1) NOT NULL DEFAULT 'F';
    end;



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go