/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Wasim Shaikh
   date: 10/31/2025
   versions: 10.20
   issue: TFS-2093935-JMW-0013.11
   desc: Add START_DATE and END_DATE columns with constraints, indexes, and comments
         to G_ROUTE_OPERATION_STEPS and STG_ROUTE_CODE tables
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

    -- =====================================================
    -- 2. ADD CHECK CONSTRAINTS
    -- =====================================================

    -- Check constraint for G_ROUTE_OPERATION_STEPS
    IF NOT EXISTS (
        SELECT * FROM sys.check_constraints
        WHERE name = 'CHK_G_ROUTE_OP_STEPS_DATE_RANGE'
    )
    BEGIN
        ALTER TABLE G_ROUTE_OPERATION_STEPS
        ADD CONSTRAINT CHK_G_ROUTE_OP_STEPS_DATE_RANGE
        CHECK (END_DATE IS NULL OR END_DATE >= START_DATE);

        PRINT 'Added check constraint: CHK_G_ROUTE_OP_STEPS_DATE_RANGE';
    END
    ELSE
    BEGIN
        PRINT 'Check constraint CHK_G_ROUTE_OP_STEPS_DATE_RANGE already exists, skipping...';
    END;

    -- Check constraint for STG_ROUTE_CODE
    IF NOT EXISTS (
        SELECT * FROM sys.check_constraints
        WHERE name = 'CHK_STG_ROUTE_CODE_DATE_RANGE'
    )
    BEGIN
        ALTER TABLE STG_ROUTE_CODE
        ADD CONSTRAINT CHK_STG_ROUTE_CODE_DATE_RANGE
        CHECK (END_DATE IS NULL OR END_DATE >= START_DATE);

        PRINT 'Added check constraint: CHK_STG_ROUTE_CODE_DATE_RANGE';
    END
    ELSE
    BEGIN
        PRINT 'Check constraint CHK_STG_ROUTE_CODE_DATE_RANGE already exists, skipping...';
    END;

    -- =====================================================
    -- 3. ADD PERFORMANCE INDEXES
    -- =====================================================

    -- Index for G_ROUTE_OPERATION_STEPS
    IF NOT EXISTS (
        SELECT * FROM sys.indexes
        WHERE name = 'IDX_G_ROUTE_OP_STEPS_DATES'
          AND object_id = OBJECT_ID('G_ROUTE_OPERATION_STEPS')
    )
    BEGIN
        CREATE INDEX IDX_G_ROUTE_OP_STEPS_DATES
        ON G_ROUTE_OPERATION_STEPS(START_DATE, END_DATE);

        PRINT 'Created index: IDX_G_ROUTE_OP_STEPS_DATES';
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_G_ROUTE_OP_STEPS_DATES already exists, skipping...';
    END;

    -- Index for STG_ROUTE_CODE
    IF NOT EXISTS (
        SELECT * FROM sys.indexes
        WHERE name = 'IDX_STG_ROUTE_CODE_DATES'
          AND object_id = OBJECT_ID('STG_ROUTE_CODE')
    )
    BEGIN
        CREATE INDEX IDX_STG_ROUTE_CODE_DATES
        ON STG_ROUTE_CODE(START_DATE, END_DATE);

        PRINT 'Created index: IDX_STG_ROUTE_CODE_DATES';
    END
    ELSE
    BEGIN
        PRINT 'Index IDX_STG_ROUTE_CODE_DATES already exists, skipping...';
    END;

    -- =====================================================
    -- 4. ADD EXTENDED PROPERTIES (SQL Server Comments)
    -- =====================================================

    -- Comments for G_ROUTE_OPERATION_STEPS.START_DATE
    IF NOT EXISTS (
        SELECT * FROM sys.extended_properties
        WHERE major_id = OBJECT_ID('G_ROUTE_OPERATION_STEPS')
          AND name = 'MS_Description'
          AND minor_id = (
              SELECT column_id FROM sys.columns
              WHERE object_id = OBJECT_ID('G_ROUTE_OPERATION_STEPS')
                AND name = 'START_DATE'
          )
    )
    BEGIN
        EXEC sp_addextendedproperty
            @name = N'MS_Description',
            @value = N'Date when operation step becomes effective',
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE',  @level1name = 'G_ROUTE_OPERATION_STEPS',
            @level2type = N'COLUMN', @level2name = 'START_DATE';

        PRINT 'Added comment for G_ROUTE_OPERATION_STEPS.START_DATE';
    END
    ELSE
    BEGIN
        PRINT 'Comment for G_ROUTE_OPERATION_STEPS.START_DATE already exists, skipping...';
    END;

    -- Comments for G_ROUTE_OPERATION_STEPS.END_DATE
    IF NOT EXISTS (
        SELECT * FROM sys.extended_properties
        WHERE major_id = OBJECT_ID('G_ROUTE_OPERATION_STEPS')
          AND name = 'MS_Description'
          AND minor_id = (
              SELECT column_id FROM sys.columns
              WHERE object_id = OBJECT_ID('G_ROUTE_OPERATION_STEPS')
                AND name = 'END_DATE'
          )
    )
    BEGIN
        EXEC sp_addextendedproperty
            @name = N'MS_Description',
            @value = N'Date when operation step expires (NULL = permanent)',
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE',  @level1name = 'G_ROUTE_OPERATION_STEPS',
            @level2type = N'COLUMN', @level2name = 'END_DATE';

        PRINT 'Added comment for G_ROUTE_OPERATION_STEPS.END_DATE';
    END
    ELSE
    BEGIN
        PRINT 'Comment for G_ROUTE_OPERATION_STEPS.END_DATE already exists, skipping...';
    END;

    -- Comments for STG_ROUTE_CODE.START_DATE
    IF NOT EXISTS (
        SELECT * FROM sys.extended_properties
        WHERE major_id = OBJECT_ID('STG_ROUTE_CODE')
          AND name = 'MS_Description'
          AND minor_id = (
              SELECT column_id FROM sys.columns
              WHERE object_id = OBJECT_ID('STG_ROUTE_CODE')
                AND name = 'START_DATE'
          )
    )
    BEGIN
        EXEC sp_addextendedproperty
            @name = N'MS_Description',
            @value = N'Operation step start date from host ERP',
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE',  @level1name = 'STG_ROUTE_CODE',
            @level2type = N'COLUMN', @level2name = 'START_DATE';

        PRINT 'Added comment for STG_ROUTE_CODE.START_DATE';
    END
    ELSE
    BEGIN
        PRINT 'Comment for STG_ROUTE_CODE.START_DATE already exists, skipping...';
    END;

    -- Comments for STG_ROUTE_CODE.END_DATE
    IF NOT EXISTS (
        SELECT * FROM sys.extended_properties
        WHERE major_id = OBJECT_ID('STG_ROUTE_CODE')
          AND name = 'MS_Description'
          AND minor_id = (
              SELECT column_id FROM sys.columns
              WHERE object_id = OBJECT_ID('STG_ROUTE_CODE')
                AND name = 'END_DATE'
          )
    )
    BEGIN
        EXEC sp_addextendedproperty
            @name = N'MS_Description',
            @value = N'Operation step end date from host ERP (NULL = permanent)',
            @level0type = N'SCHEMA', @level0name = 'dbo',
            @level1type = N'TABLE',  @level1name = 'STG_ROUTE_CODE',
            @level2type = N'COLUMN', @level2name = 'END_DATE';

        PRINT 'Added comment for STG_ROUTE_CODE.END_DATE';
    END
    ELSE
    BEGIN
        PRINT 'Comment for STG_ROUTE_CODE.END_DATE already exists, skipping...';
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
    PRINT 'complete ' + @filename
end
go
