/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/31/2023
   versions: 
      issue: 1937410
       desc: This script wii be be used to increase the Route Code field to support up to 50 chars.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230904a'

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
	
    set @ex = dbo.columnExists('G_OPERATION','ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE G_OPERATION ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('G_OPERATION_HIST','ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE G_OPERATION_HIST ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('NCLINE_D_HIST','ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE NCLINE_D_HIST ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('G_ROUTE_CODE','ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE G_ROUTE_CODE ALTER COLUMN ROUTE_CODE NVARCHAR(50) NOT NULL;
    end;

    set @ex = dbo.columnExists('G_ROUTE_OPERATION_STEPS','ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE G_ROUTE_OPERATION_STEPS ALTER COLUMN ROUTE_CODE NVARCHAR(50) NOT NULL;
    end;

    set @ex = dbo.columnExists('NCLINE_D','ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE NCLINE_D ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('SN_SPEC_INSTRUCTIONS','ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE SN_SPEC_INSTRUCTIONS ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('STG_ROUTE_CODE','ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE STG_ROUTE_CODE ALTER COLUMN ROUTE_CODE NVARCHAR(50) NOT NULL;
    end;

    set @ex = dbo.columnExists('STG_WORK_ORDER_ROUTE_HEADER','TEMPLATE_ROUTE_CODE_USED');
    if @ex = 1
    begin
        ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER ALTER COLUMN TEMPLATE_ROUTE_CODE_USED NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('G_ITEM_MASTER','ROUTE_CODE_SN');
    if @ex = 1
    begin
        ALTER TABLE G_ITEM_MASTER ALTER COLUMN ROUTE_CODE_SN NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('G_ROUTE_CODE','ORIG_ROUTE_CODE');
    if @ex = 1
    begin
        ALTER TABLE G_ROUTE_CODE ALTER COLUMN ORIG_ROUTE_CODE NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT','TEMPLATE_ROUTE_CODE_USED');
    if @ex = 1
    begin
        ALTER TABLE G_WORK_ORDERS_AUDIT ALTER COLUMN TEMPLATE_ROUTE_CODE_USED NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('RI_PO_LINE_ITEM','ROUTE_CODE_SN');
    if @ex = 1
    begin
        ALTER TABLE RI_PO_LINE_ITEM ALTER COLUMN ROUTE_CODE_SN NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('RI_PO_LINE_ITEM_AUDIT','ROUTE_CODE_SN');
    if @ex = 1
    begin
        ALTER TABLE RI_PO_LINE_ITEM_AUDIT ALTER COLUMN ROUTE_CODE_SN NVARCHAR(50) NULL;
    end;

    set @ex = dbo.columnExists('G_WORK_ORDERS','TEMPLATE_ROUTE_CODE_USED');
    if @ex = 1
    begin
        ALTER TABLE G_WORK_ORDERS ALTER COLUMN TEMPLATE_ROUTE_CODE_USED NVARCHAR(50) NULL;
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go