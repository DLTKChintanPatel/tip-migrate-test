/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Wasim Shaikh
   date: 04/10/2026
   versions: 10.20
   issue: TFS-2093935-JMW-0013.11
   desc: Add START_DATE and END_DATE columns to G_HOST_ROUTE_OPERATION_STEPS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260410a'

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

    -- Add START_DATE to G_HOST_ROUTE_OPERATION_STEPS (NULL allowed)
    IF COL_LENGTH('G_HOST_ROUTE_OPERATION_STEPS','START_DATE') IS NULL
    begin
      ALTER TABLE G_HOST_ROUTE_OPERATION_STEPS ADD START_DATE DATETIME;
      PRINT 'Added column: G_HOST_ROUTE_OPERATION_STEPS.START_DATE';
    end
    else
    begin
      PRINT 'Column G_HOST_ROUTE_OPERATION_STEPS.START_DATE already exists, skipping...';
    end;

    -- Add END_DATE to G_HOST_ROUTE_OPERATION_STEPS (NULL allowed)
    IF COL_LENGTH('G_HOST_ROUTE_OPERATION_STEPS','END_DATE') IS NULL
    begin
      ALTER TABLE G_HOST_ROUTE_OPERATION_STEPS ADD END_DATE DATETIME;
      PRINT 'Added column: G_HOST_ROUTE_OPERATION_STEPS.END_DATE';
    end
    else
    begin
      PRINT 'Column G_HOST_ROUTE_OPERATION_STEPS.END_DATE already exists, skipping...';
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
    PRINT 'complete ' + @filename
end
go
