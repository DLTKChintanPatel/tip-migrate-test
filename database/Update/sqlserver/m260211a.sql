
  /*
       Quality Database Modification SQL Script
       Copyright (C) TIP Technologies, Inc. 1989-2026
        mods by: TIP Technologies
           date: 02/11/2026
       versions: 10.20.0
          issue: 2288695
           desc: Add STATUS_FOR_TASK_EMAIL column to APQ_TYPE_HIST to fix duplicate task plan email issue
  */

  DECLARE @filename varchar(10);
  DECLARE @res int;

  SELECT @filename = 'm260211a';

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
    -- Add STATUS_FOR_TASK_EMAIL column to APQ_TYPE_HIST table
    -- =====================================================================
     BEGIN

        -- Add or modify STATUS_FOR_TASK_EMAIL column in APQ_TYPE_HIST
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('APQ_TYPE_HIST') AND name = 'STATUS_FOR_TASK_EMAIL')
        BEGIN
            ALTER TABLE APQ_TYPE_HIST ADD STATUS_FOR_TASK_EMAIL CHAR(1) NULL DEFAULT 'P';
            PRINT 'Added STATUS_FOR_TASK_EMAIL column to APQ_TYPE_HIST with default value P';
        END
        ELSE
        BEGIN
            -- If column exists, ensure it allows NULL
            ALTER TABLE APQ_TYPE_HIST ALTER COLUMN STATUS_FOR_TASK_EMAIL CHAR(1) NULL;
            PRINT 'Modified STATUS_FOR_TASK_EMAIL column in APQ_TYPE_HIST to allow NULL values';
        END

     END

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      EXECUTE update_end_step @p_update_filename = @filename;
      PRINT 'Complete ' + @filename
  END;
  GO
