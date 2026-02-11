
  /*
       Quality Database Modification SQL Script
       Copyright (C) TIP Technologies, Inc. 1989-2026
        mods by: TIP Technologies
           date: 02/11/2026
       versions: 10.20.0
          issue: CA Task Planning Escalation Issue
           desc: Add TASK_ESC_NOTIFY and TASK_ESC_OVERDUE columns to CA_TYPE_HIST to fix task planning escalation
  */

  DECLARE @filename varchar(10);
  DECLARE @res int;

  SELECT @filename = 'm260211b';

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
    -- Add task escalation fields to CA_TYPE_HIST table
    -- =====================================================================
     BEGIN

        -- Add TASK_ESC_NOTIFY column to CA_TYPE_HIST if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('CA_TYPE_HIST') AND name = 'TASK_ESC_NOTIFY')
        BEGIN
            ALTER TABLE CA_TYPE_HIST ADD TASK_ESC_NOTIFY INT NULL;
            PRINT 'Added TASK_ESC_NOTIFY column to CA_TYPE_HIST';
        END
        ELSE
        BEGIN
            PRINT 'Column TASK_ESC_NOTIFY already exists in CA_TYPE_HIST';
        END

        -- Add TASK_ESC_OVERDUE column to CA_TYPE_HIST if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('CA_TYPE_HIST') AND name = 'TASK_ESC_OVERDUE')
        BEGIN
            ALTER TABLE CA_TYPE_HIST ADD TASK_ESC_OVERDUE INT NULL;
            PRINT 'Added TASK_ESC_OVERDUE column to CA_TYPE_HIST';
        END
        ELSE
        BEGIN
            PRINT 'Column TASK_ESC_OVERDUE already exists in CA_TYPE_HIST';
        END

     END

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      EXECUTE update_end_step @p_update_filename = @filename;
      PRINT 'Complete ' + @filename
  END;
  GO
