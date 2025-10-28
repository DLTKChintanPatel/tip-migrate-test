/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: TIP Technologies Krishna M.
       date: 10/28/2025
   versions: 10.20
      issue: Product Backlog Item 2434519: MRP Route Revision Field Update
       desc: Review Item Master, Routing, and Manufacturing Plan Part and Route Revision fields to determine if MRP labeled items should be Oracle Interface specific or can be shared under existing Routing Revision Field.  
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm251028a'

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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------
    
    -- Add your SQL Server statements here
	 -- G_ROUTE_CODE table: Rename ROUTE_REV to AUDIT_TRAIL_REVISION
        IF COL_LENGTH('G_ROUTE_CODE','ROUTE_REV') IS NOT NULL
         EXEC sp_rename 'G_ROUTE_CODE.ROUTE_REV', 'AUDIT_TRAIL_REVISION', 'COLUMN';

        -- G_ROUTE_CODE table: Rename MRP_ROUTE_REV to ROUTING_REVISION
        IF COL_LENGTH('G_ROUTE_CODE','MRP_ROUTE_REV') IS NOT NULL
         EXEC sp_rename 'G_ROUTE_CODE.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';
		 
		  -- G_ROUTE_OPERATION_STEPS table: Rename ROUTE_REV to AUDIT_TRAIL_REVISION
        IF COL_LENGTH('G_ROUTE_OPERATION_STEPS','ROUTE_REV') IS NOT NULL
         EXEC sp_rename 'G_ROUTE_OPERATION_STEPS.ROUTE_REV', 'AUDIT_TRAIL_REVISION', 'COLUMN';

        -- G_ROUTE_OPERATION_STEPS table: Rename MRP_ROUTE_REV to ROUTING_REVISION
        IF COL_LENGTH('G_ROUTE_OPERATION_STEPS','MRP_ROUTE_REV') IS NOT NULL
         EXEC sp_rename 'G_ROUTE_OPERATION_STEPS.MRP_ROUTE_REV', 'ROUTING_REVISION', 'COLUMN';

        -- Recreate index with new column names (only affects G_ROUTE_CODE table)
        if exists (select * from sysindexes where name = 'G_ROUTE_CODE001')
          drop index G_ROUTE_CODE.G_ROUTE_CODE001;
        if Not exists (select * from sysindexes where name = 'G_ROUTE_CODE001')
          CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, AUDIT_TRAIL_REVISION, ROUTE_NUMBER, BUSINESS_UNIT,
  PLAN_NUMBER, PLAN_REVISION, ROUTING_REVISION, ALTERNATE);
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go