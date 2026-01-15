
  /*
       Quality Database Modification SQL Script
       Copyright (C) TIP Technologies, Inc. 1989-2025
        mods by: TIP Technologies
           date: 01/15/2026
       versions: 10.20.0
          issue: 2334448
           desc: Add FME Style field to FME tables and Query Builder
  */

  DECLARE @filename varchar(10);
  DECLARE @res int;
  DECLARE @cnt int;
  DECLARE @fieldId int;
  DECLARE @opId int;
  DECLARE @opId2 int;

  SELECT @filename = 'm260115a';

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
    -- PART 1: Add FME_STYLE and OPERATION, STEP column to database tables
    -- =====================================================================
     BEGIN

        -- Add FME_STYLE column to FME_TYPE if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_TYPE') AND name = 'FME_STYLE')
        BEGIN
            ALTER TABLE FME_TYPE ADD FME_STYLE VARCHAR(50);
            PRINT 'Added FME_STYLE column to FME_TYPE';
        END

        -- Add FME_STYLE column to FME_RECORD if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_RECORD') AND name = 'FME_STYLE')
        BEGIN
            ALTER TABLE FME_RECORD ADD FME_STYLE VARCHAR(50);
            PRINT 'Added FME_STYLE column to FME_RECORD';
        END

        -- Add FME_STYLE column to FME_TYPE_HIST if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_TYPE_HIST') AND name = 'FME_STYLE')
        BEGIN
            ALTER TABLE FME_TYPE_HIST ADD FME_STYLE VARCHAR(50);
            PRINT 'Added FME_STYLE column to FME_TYPE_HIST';
        END

        -- Add OPERATION column to FME_TASK_PLAN if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_TASK_PLAN') AND name = 'OPERATION')
        BEGIN
            ALTER TABLE FME_TASK_PLAN ADD OPERATION VARCHAR(255);
            PRINT 'Added OPERATION column to FME_TASK_PLAN';
        END

        -- Add STEP column to FME_TASK_PLAN if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_TASK_PLAN') AND name = 'STEP')
        BEGIN
            ALTER TABLE FME_TASK_PLAN ADD STEP VARCHAR(255);
            PRINT 'Added STEP column to FME_TASK_PLAN';
        END

        -- Add OPERATION column to FME_TASK_PLAN_HIST if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_TASK_PLAN_HIST') AND name = 'OPERATION')
        BEGIN
            ALTER TABLE FME_TASK_PLAN_HIST ADD OPERATION VARCHAR(255);
            PRINT 'Added OPERATION column to FME_TASK_PLAN_HIST';
        END

        -- Add STEP column to FME_TASK_PLAN_HIST if it doesn't exist
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_TASK_PLAN_HIST') AND name = 'STEP')
        BEGIN
            ALTER TABLE FME_TASK_PLAN_HIST ADD STEP VARCHAR(255);
            PRINT 'Added STEP column to FME_TASK_PLAN_HIST';
        END


        -- Populate FME_STYLE in FME_TYPE with default value
        IF EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_TYPE') AND name = 'FME_STYLE')
        BEGIN
            EXEC('UPDATE FME_TYPE SET FME_STYLE = ''DFMEA'' WHERE FME_STYLE IS NULL');
            PRINT 'Populated FME_STYLE in FME_TYPE with default value';
        END

        -- Populate FME_STYLE in FME_TYPE_HIST from FME_TYPE
        IF EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('FME_TYPE_HIST') AND name = 'FME_STYLE')
        BEGIN
            EXEC('UPDATE FME_TYPE_HIST SET FME_STYLE = (SELECT TOP 1 FME_STYLE FROM FME_TYPE WHERE FME_TYPE.TYPE = FME_TYPE_HIST.TYPE AND FME_TYPE.BUSINESS_UNIT = FME_TYPE_HIST.BUSINESS_UNIT) WHERE FME_STYLE IS NULL');
            PRINT 'Populated FME_STYLE in FME_TYPE_HIST from FME_TYPE';
        END
     END

    -- =====================================================================
    -- PART 2: Configure Query Builder
    -- =====================================================================

      -- Step 1: Create Q_OP_GROUP
      SELECT @cnt = COUNT(*) FROM Q_OP_GROUP WHERE NAME = 'fmeStyle';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_OP_GROUP (NAME, QUERY)
          VALUES ('fmeStyle', NULL);
          PRINT 'Created Q_OP_GROUP for fmeStyle';
      END
      ELSE
      BEGIN
          -- Update existing Q_OP_GROUP to use static list
          UPDATE Q_OP_GROUP
          SET QUERY = NULL
          WHERE NAME = 'fmeStyle';
          PRINT 'Updated Q_OP_GROUP to use static predefined list';
      END;

      -- Step 2: Create Q_OPERATION - WHICH_IS_BLANK
      SELECT @opId = ISNULL(MAX(CAST(ID AS INT)), 0) + 1 FROM Q_OPERATION;
      SELECT @cnt = COUNT(*) FROM Q_OPERATION WHERE Q_OP_GROUP_NAME = 'fmeStyle' AND DISPLAY_KEY = 'WHICH_IS_BLANK';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
          VALUES (CAST(@opId AS VARCHAR), 'WHICH_IS_BLANK', 'fmeStyle', '(col is null or col = '''')', 'text', 'F');
          PRINT 'Created WHICH_IS_BLANK operation for fmeStyle';
      END;

      -- Step 3: Create Q_OPERATION - TEXT_CONTAINED_IN_LIST with Q_CHOICE entries
      SELECT @opId2 = ISNULL(MAX(CAST(ID AS INT)), 0) + 1 FROM Q_OPERATION;
      SELECT @cnt = COUNT(*) FROM Q_OPERATION WHERE Q_OP_GROUP_NAME = 'fmeStyle' AND DISPLAY_KEY = 'TEXT_CONTAINED_IN_LIST';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
          VALUES (CAST(@opId2 AS VARCHAR), 'TEXT_CONTAINED_IN_LIST', 'fmeStyle', 'col IN (snip)', 'choicemulti', 'T');
          PRINT 'Created TEXT_CONTAINED_IN_LIST operation for fmeStyle';
      END
      ELSE
      BEGIN
          SELECT @opId2 = CAST(ID AS INT) FROM Q_OPERATION WHERE Q_OP_GROUP_NAME = 'fmeStyle' AND DISPLAY_KEY = 'TEXT_CONTAINED_IN_LIST';
      END;

      -- Add Q_CHOICE entries for each FME Style value
      SELECT @cnt = COUNT(*) FROM Q_CHOICE WHERE OP_ID = CAST(@opId2 AS VARCHAR) AND Q_VALUE = 'DFMEA';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (CAST(@opId2 AS VARCHAR), 1, 'DFMEA', 'DFMEA');
          PRINT 'Added Q_CHOICE for DFMEA';
      END;

      SELECT @cnt = COUNT(*) FROM Q_CHOICE WHERE OP_ID = CAST(@opId2 AS VARCHAR) AND Q_VALUE = 'PFMEA';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (CAST(@opId2 AS VARCHAR), 2, 'PFMEA', 'PFMEA');
          PRINT 'Added Q_CHOICE for PFMEA';
      END;

      SELECT @cnt = COUNT(*) FROM Q_CHOICE WHERE OP_ID = CAST(@opId2 AS VARCHAR) AND Q_VALUE = 'SFMEA';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (CAST(@opId2 AS VARCHAR), 3, 'SFMEA', 'SFMEA');
          PRINT 'Added Q_CHOICE for SFMEA';
      END;

      SELECT @cnt = COUNT(*) FROM Q_CHOICE WHERE OP_ID = CAST(@opId2 AS VARCHAR) AND Q_VALUE = 'SWFMEA';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (CAST(@opId2 AS VARCHAR), 4, 'SWFMEA', 'SWFMEA');
          PRINT 'Added Q_CHOICE for SWFMEA';
      END;

      SELECT @cnt = COUNT(*) FROM Q_CHOICE WHERE OP_ID = CAST(@opId2 AS VARCHAR) AND Q_VALUE = 'SEFMEA';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (CAST(@opId2 AS VARCHAR), 5, 'SEFMEA', 'SEFMEA');
          PRINT 'Added Q_CHOICE for SEFMEA';
      END;

      SELECT @cnt = COUNT(*) FROM Q_CHOICE WHERE OP_ID = CAST(@opId2 AS VARCHAR) AND Q_VALUE = 'FFMEA';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (CAST(@opId2 AS VARCHAR), 6, 'FFMEA', 'FFMEA');
          PRINT 'Added Q_CHOICE for FFMEA';
      END;

      SELECT @cnt = COUNT(*) FROM Q_CHOICE WHERE OP_ID = CAST(@opId2 AS VARCHAR) AND Q_VALUE = 'LFMEA';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES (CAST(@opId2 AS VARCHAR), 7, 'LFMEA', 'LFMEA');
          PRINT 'Added Q_CHOICE for LFMEA';
      END;

      -- Step 4: Delete existing Q_FIELD entry if it has wrong ID (>= 100000)
      SELECT @cnt = COUNT(*) FROM Q_FIELD WHERE DISPLAY_KEY = 'FME Style' AND ID >= 100000;
      IF @cnt > 0
      BEGIN
          SELECT @fieldId = ID FROM Q_FIELD WHERE DISPLAY_KEY = 'FME Style';
          PRINT 'Deleting Q_FIELD with wrong ID: ' + CAST(@fieldId AS VARCHAR);

          -- Delete related records first
          DELETE FROM Q_TYPE_QUICKFIELD WHERE Q_FIELD_ID = @fieldId;
          DELETE FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = @fieldId;
          DELETE FROM Q_FIELD WHERE ID = @fieldId;
      END;

      -- Step 5: Create Q_FIELD with correct ID (< 100000)
      SELECT @fieldId = ISNULL(MAX(ID), 0) + 1 FROM Q_FIELD WHERE ID < 100000;
      SELECT @cnt = COUNT(*) FROM Q_FIELD WHERE DISPLAY_KEY = 'FME Style';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
          VALUES (@fieldId, 'FME Style', 'FME_INFO_GROUP', 'text', 'FME_TYPE_HIST.FME_STYLE', 'F');
          PRINT 'Created Q_FIELD for FME Style with ID: ' + CAST(@fieldId AS VARCHAR);
      END
      ELSE
      BEGIN
          SELECT @fieldId = ID FROM Q_FIELD WHERE DISPLAY_KEY = 'FME Style';
          PRINT 'Q_FIELD for FME Style already exists with ID: ' + CAST(@fieldId AS VARCHAR);

          -- Ensure DB_FIELD points to FME_TYPE_HIST.FME_STYLE
          UPDATE Q_FIELD
          SET DB_FIELD = 'FME_TYPE_HIST.FME_STYLE',
              GROUPING_KEY = 'FME_INFO_GROUP',
              Q_OP_GROUP_NAME = 'text'
          WHERE ID = @fieldId;
          PRINT 'Updated Q_FIELD DB_FIELD to FME_TYPE_HIST.FME_STYLE';
      END;

      -- Step 6: Create Q_TYPE_QUICKFIELD (Find tab)
      SELECT @cnt = COUNT(*) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = @fieldId;
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
          VALUES ('FME', @fieldId, 11, 'fmeStyle', NULL, NULL); 
          PRINT 'Created Q_TYPE_QUICKFIELD for FME Style';
      END
      ELSE
      BEGIN
          -- Update order and operation group
          UPDATE Q_TYPE_QUICKFIELD
          SET Q_ORDER = 11,
              Q_OP_GROUP_NAME = 'fmeStyle'
          WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = @fieldId;
          PRINT 'Updated Q_TYPE_QUICKFIELD for FME Style';
      END;

      -- Step 7: Create Q_TYPE_FIELDS (Query Builder tab)
      SELECT @cnt = COUNT(*) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = @fieldId;
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
          VALUES ('FME', @fieldId, 102, 'FME_INFO_GROUP', 'fmeStyle', NULL, NULL);
          PRINT 'Created Q_TYPE_FIELDS for FME Style';
      END
      ELSE
      BEGIN
          -- Update to ensure all values are correct
          UPDATE Q_TYPE_FIELDS
          SET GROUPING_KEY = 'FME_INFO_GROUP',
              Q_OP_GROUP_NAME = 'fmeStyle'
          WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = @fieldId;
          PRINT 'Updated Q_TYPE_FIELDS for FME Style';
      END;

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      EXECUTE update_end_step @p_update_filename = @filename;
      PRINT 'Complete ' + @filename
  END;
  GO