/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Krishna M.
   date: 10/28/2025
   versions: 10.20
   issue: TFS-2434522 / TFS-2506384
   desc: Rename MRP_ROUTE_REV to ROUTING_REVISION in STG_ROUTE_CODE table
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    DECLARE @rowCount int
    select @filename = 'm251028c'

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
    --		Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- STG_ROUTE_CODE table: Rename MRP_ROUTE_REV to ROUTING_REVISION
    DECLARE @oldColExists int;
    DECLARE @newColExists int;

    SET @oldColExists = dbo.columnExists('STG_ROUTE_CODE', 'MRP_ROUTE_REV');
    SET @newColExists = dbo.columnExists('STG_ROUTE_CODE', 'ROUTING_REVISION');

    IF @oldColExists > 0 AND @newColExists = 0
    BEGIN
        EXEC sp_rename 'STG_ROUTE_CODE.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
        PRINT 'Renamed column MRP_ROUTE_REV to ROUTING_REVISION in STG_ROUTE_CODE table';
    END
    ELSE IF @newColExists > 0
    BEGIN
        PRINT 'Column ROUTING_REVISION already exists in STG_ROUTE_CODE table. Skipping rename.';
    END
    ELSE
    BEGIN
        PRINT 'Column MRP_ROUTE_REV does not exist in STG_ROUTE_CODE table. Skipping rename.';
    END

    PRINT 'Successfully processed MRP_ROUTE_REV to ROUTING_REVISION column in STG_ROUTE_CODE table';

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
