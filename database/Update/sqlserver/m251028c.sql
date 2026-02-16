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
    -- Only rename if the old column exists and new column doesn't exist
    IF COL_LENGTH('STG_ROUTE_CODE', 'MRP_ROUTE_REV') IS NOT NULL
       AND COL_LENGTH('STG_ROUTE_CODE', 'ROUTING_REVISION') IS NULL
    BEGIN
        EXEC sp_rename 'STG_ROUTE_CODE.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
        PRINT 'Renamed column MRP_ROUTE_REV to ROUTING_REVISION in STG_ROUTE_CODE table';
    END
    ELSE
    BEGIN
        IF COL_LENGTH('STG_ROUTE_CODE', 'ROUTING_REVISION') IS NOT NULL
            PRINT 'Column ROUTING_REVISION already exists in STG_ROUTE_CODE table, skipping rename';
        ELSE IF COL_LENGTH('STG_ROUTE_CODE', 'MRP_ROUTE_REV') IS NULL
            PRINT 'Column MRP_ROUTE_REV does not exist in STG_ROUTE_CODE table, skipping rename';
    END

    PRINT 'Successfully processed column rename for STG_ROUTE_CODE table';

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
