/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Nikita Patel
   date: 10/13/2025
   versions: 10.20
   issue: TFS-2506384
   desc: Add ROUTING_REVISION column to Manufacturing Plan tables (renamed from MRP_ROUTE_REV)
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm251013b'

    execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

    -- Add ROUTING_REVISION column to G_MANUFACTURING_PLAN table
    set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'ROUTING_REVISION');
	if @ex < 1
	begin
	  ALTER TABLE G_MANUFACTURING_PLAN ADD ROUTING_REVISION NVARCHAR(20);
	end;

    -- Add ROUTING_REVISION column to G_MANUFACTURING_PLAN_AUDIT table
    set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'ROUTING_REVISION');
	if @ex < 1
	begin
	  ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD ROUTING_REVISION NVARCHAR(20);
	end;

    -- Migrate data from MRP_ROUTE_REV to ROUTING_REVISION in G_MANUFACTURING_PLAN
    UPDATE G_MANUFACTURING_PLAN SET ROUTING_REVISION = MRP_ROUTE_REV WHERE MRP_ROUTE_REV IS NOT NULL;

    -- Migrate data from MRP_ROUTE_REV to ROUTING_REVISION in G_MANUFACTURING_PLAN_AUDIT
    UPDATE G_MANUFACTURING_PLAN_AUDIT SET ROUTING_REVISION = MRP_ROUTE_REV WHERE MRP_ROUTE_REV IS NOT NULL;

    -- DROP OLD COLUMN MRP_ROUTE_REV FROM G_MANUFACTURING_PLAN AND G_MANUFACTURING_PLAN_AUDIT

    SET @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'MRP_ROUTE_REV');
    IF @ex > 0
    BEGIN
        ALTER TABLE G_MANUFACTURING_PLAN DROP COLUMN MRP_ROUTE_REV;
    END;

    SET @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'MRP_ROUTE_REV');
    IF @ex > 0
    BEGIN
        ALTER TABLE G_MANUFACTURING_PLAN_AUDIT DROP COLUMN MRP_ROUTE_REV;
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
