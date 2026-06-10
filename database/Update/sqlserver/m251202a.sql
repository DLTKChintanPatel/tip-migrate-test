
  /*
       Quality Database Modification SQL Script
       Copyright (C) TIP Technologies, Inc. 1989-2025
        mods by: TIP Technologies
           date: 12/02/2025
       versions: 10.20.0
          issue: 2334447
           desc: Add Task Plan Completed By and Date Completed fields to FME_RECORD
  */

  DECLARE @filename varchar(10);
  DECLARE @res int;

  SELECT @filename = 'm251202a';

  EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';

    IF @res = 1
    BEGIN
        PRINT 'skipped ' + @filename;
        RETURN;
    END;
    ELSE
    BEGIN
        PRINT 'execute ' + @filename;

    -- =====================================================================
    -- Add Task Plan Completed By and Date Completed columns to FME_RECORD
    -- =====================================================================
     BEGIN

        -- Add TASK_PLAN_COMPLETED_BY column to FME_RECORD if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_RECORD') AND name = 'TASK_PLAN_COMPLETED_BY')
        BEGIN
            ALTER TABLE FME_RECORD ADD TASK_PLAN_COMPLETED_BY VARCHAR(8);
            PRINT 'Added TASK_PLAN_COMPLETED_BY column to FME_RECORD';
        END

        -- Add TASK_PLAN_DATE_COMPLETED column to FME_RECORD if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_RECORD') AND name = 'TASK_PLAN_DATE_COMPLETED')
        BEGIN
            ALTER TABLE FME_RECORD ADD TASK_PLAN_DATE_COMPLETED DATETIME;
            PRINT 'Added TASK_PLAN_DATE_COMPLETED column to FME_RECORD';
        END

        -- Add TASK_PLAN_COMPLETED_BY column to FME_RECORD_HIST if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_RECORD_HIST') AND name = 'TASK_PLAN_COMPLETED_BY')
        BEGIN
            ALTER TABLE FME_RECORD_HIST ADD TASK_PLAN_COMPLETED_BY VARCHAR(8);
            PRINT 'Added TASK_PLAN_COMPLETED_BY column to FME_RECORD_HIST';
        END

        -- Add TASK_PLAN_DATE_COMPLETED column to FME_RECORD_HIST if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_RECORD_HIST') AND name = 'TASK_PLAN_DATE_COMPLETED')
        BEGIN
            ALTER TABLE FME_RECORD_HIST ADD TASK_PLAN_DATE_COMPLETED DATETIME;
            PRINT 'Added TASK_PLAN_DATE_COMPLETED column to FME_RECORD_HIST';
        END

     END

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      EXECUTE update_end_step @p_update_filename = @filename;
      PRINT 'Complete ' + @filename
  END;
  GO
