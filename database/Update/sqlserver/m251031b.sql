/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Wasim Shaikh
   date: 10/31/2025
   versions: 10.20
   issue: TFS-2093935-JMW-0013.11
   desc: Add START_DATE and END_DATE columns to G_ROUTE_OPERATION_STEPS and STG_ROUTE_CODE tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm251031b'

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

    -- =====================================================
    -- 1. ADD COLUMNS
    -- =====================================================

    -- Add START_DATE to G_ROUTE_OPERATION_STEPS (NOT NULL with DEFAULT)
    -- Pattern source: m231129a.sql line 32
    set @ex = dbo.columnExists('G_ROUTE_OPERATION_STEPS', 'START_DATE');
    if @ex < 1
    begin
      ALTER TABLE G_ROUTE_OPERATION_STEPS ADD START_DATE DATETIME DEFAULT GETDATE() NOT NULL;
      PRINT 'Added column: G_ROUTE_OPERATION_STEPS.START_DATE';
    end
    else
    begin
      PRINT 'Column G_ROUTE_OPERATION_STEPS.START_DATE already exists, skipping...';
    end;

    -- Add END_DATE to G_ROUTE_OPERATION_STEPS (NULL allowed)
    -- Pattern source: m190718b.sql line 28
    IF COL_LENGTH('G_ROUTE_OPERATION_STEPS','END_DATE') IS NULL
    begin
      ALTER TABLE G_ROUTE_OPERATION_STEPS ADD END_DATE DATETIME;
      PRINT 'Added column: G_ROUTE_OPERATION_STEPS.END_DATE';
    end
    else
    begin
      PRINT 'Column G_ROUTE_OPERATION_STEPS.END_DATE already exists, skipping...';
    end;

    -- Add START_DATE to STG_ROUTE_CODE (NULL allowed for staging)
    -- Pattern source: m190718b.sql line 28
    IF COL_LENGTH('STG_ROUTE_CODE','START_DATE') IS NULL
    begin
      ALTER TABLE STG_ROUTE_CODE ADD START_DATE DATETIME;
      PRINT 'Added column: STG_ROUTE_CODE.START_DATE';
    end
    else
    begin
      PRINT 'Column STG_ROUTE_CODE.START_DATE already exists, skipping...';
    end;

    -- Add END_DATE to STG_ROUTE_CODE (NULL allowed for staging)
    -- Pattern source: m190718b.sql line 28
    IF COL_LENGTH('STG_ROUTE_CODE','END_DATE') IS NULL
    begin
      ALTER TABLE STG_ROUTE_CODE ADD END_DATE DATETIME;
      PRINT 'Added column: STG_ROUTE_CODE.END_DATE';
    end
    else
    begin
      PRINT 'Column STG_ROUTE_CODE.END_DATE already exists, skipping...';
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
    PRINT 'complete ' + @filename
end
go
