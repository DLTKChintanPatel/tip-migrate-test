/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: TIP Engg.
   date: 06/17/2021
   versions: 10.0.0.16
   issue: TWJ-5428
   desc: Increase ALTERNATE to 60 characters
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210617b'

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

        set @ex = dbo.tableExists('APQ_RECORD');
        if @ex = 1
        Begin
            ALTER TABLE APQ_RECORD ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
       
        set @ex = dbo.tableExists('APQ_RECORD_HIST');
        if @ex = 1
        Begin
            ALTER TABLE APQ_RECORD_HIST ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;

        set @ex = dbo.tableExists('FME_RECORD');
        if @ex = 1
        Begin
            ALTER TABLE FME_RECORD ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;

        set @ex = dbo.tableExists('FME_RECORD_HIST');
        if @ex = 1
        Begin
            ALTER TABLE FME_RECORD_HIST ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('G_MANUFACTURING_PLAN');
        if @ex = 1
        Begin
            ALTER TABLE G_MANUFACTURING_PLAN ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('G_MANUFACTURING_PLAN_AUDIT');
        if @ex = 1
        Begin
            ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;

		set @ex = dbo.tableExists('G_ROUTE_CODE');
        if @ex = 1
        Begin
            ALTER TABLE G_ROUTE_CODE ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('G_ROUTE_OPERATION_STEPS');
        if @ex = 1
        Begin
            ALTER TABLE G_ROUTE_OPERATION_STEPS ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('G_WORK_ORDERS');
        if @ex = 1
        Begin
            ALTER TABLE G_WORK_ORDERS ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('G_WORK_ORDERS_AUDIT');
        if @ex = 1
        Begin
            ALTER TABLE G_WORK_ORDERS_AUDIT ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('RSK_RECORD');
        if @ex = 1
        Begin
            ALTER TABLE RSK_RECORD ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('SN_BOM_UPPER');
        if @ex = 1
        Begin
            ALTER TABLE SN_BOM_UPPER ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('SN_SPEC_INSTRUCTIONS');
        if @ex = 1
        Begin
            ALTER TABLE SN_SPEC_INSTRUCTIONS ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('STG_BOM_UPPER');
        if @ex = 1
        Begin
            ALTER TABLE STG_BOM_UPPER ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('STG_ROUTE_CODE');
        if @ex = 1
        Begin
            ALTER TABLE STG_ROUTE_CODE ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
		set @ex = dbo.tableExists('STG_WORK_ORDER');
        if @ex = 1
        Begin
            ALTER TABLE STG_WORK_ORDER ALTER COLUMN ALTERNATE NVARCHAR(60);
        End;
		
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go