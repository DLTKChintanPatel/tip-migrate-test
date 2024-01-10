/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Add AM_COMM_TO_CRIT002 as an non-clustered unique index  in AM_COMM_TO_CRIT table.
*/

DECLARE @filename varchar(15)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm-mis-col-len-1'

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
	
    --G_WORK_ORDERS_AUDIT
    set @cnt = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'MRP_ROUTE_REV');
    if @cnt > 0
    begin
        ALTER TABLE G_WORK_ORDERS_AUDIT ALTER COLUMN MRP_ROUTE_REV nvarchar(20);
    end;
	
    --IP_CRIT_REQ_TOOLS
    set @cnt = dbo.columnExists('IP_CRIT_REQ_TOOLS', 'ASSET_NAME');
    if @cnt > 0
    begin
        ALTER TABLE IP_CRIT_REQ_TOOLS ALTER COLUMN ASSET_NAME nvarchar(80) NOT NULL;
    end;

    --STG_BOM_UPPER
    set @cnt = dbo.columnExists('STG_BOM_UPPER', 'UL_PART_REV');
    if @cnt > 0
    begin
        ALTER TABLE STG_BOM_UPPER ALTER COLUMN UL_PART_REV NVARCHAR(20);
    end;

    --STG_REPAIR_ORDER
    set @cnt = dbo.columnExists('STG_REPAIR_ORDER', 'WORK_ORDER');
    if @cnt > 0
    begin
        ALTER TABLE STG_REPAIR_ORDER ALTER COLUMN WORK_ORDER NVARCHAR(50);
    end;

    set @cnt = dbo.columnExists('STG_REPAIR_ORDER', 'HOST_MRP_TYPE');
    if @cnt > 0
    begin
          ALTER TABLE STG_REPAIR_ORDER ALTER COLUMN HOST_MRP_TYPE nvarchar(20) NOT NULL;
    end;


    --G_DEPARTMENTS
    set @cnt = dbo.columnExists('G_DEPARTMENTS', 'HOST_MRP_TYPE');
    if @cnt > 0
    begin
        ALTER TABLE G_DEPARTMENTS ALTER COLUMN HOST_MRP_TYPE NVARCHAR(20);
    end;
   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go