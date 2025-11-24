
  /*
       Quality Database Modification SQL Script
       Copyright (C) TIP Technologies, Inc. 1989-2025
        mods by: TIP Technologies
           date: 11/06/2025
       versions: 10.20.0
          issue: 2439453
           desc: Add FME Style field to FME tables and Query Builder
  */

  -- =====================================================================
  -- PART 1: Add FME_STYLE column to database tables
  -- =====================================================================

  -- Add FME_STYLE to FME_TYPE table
  ALTER TABLE FME_TYPE ADD FME_STYLE VARCHAR(50);

  -- Add FME_STYLE to FME_RECORD table
  ALTER TABLE FME_RECORD ADD FME_STYLE VARCHAR(50);

  -- Add FME_STYLE to FME_TYPE_HIST table
  ALTER TABLE FME_TYPE_HIST ADD FME_STYLE VARCHAR(50);

  ALTER TABLE FME_TASK_PLAN ADD OPERATION VARCHAR(255);

  ALTER TABLE FME_TASK_PLAN ADD STEP VARCHAR(255);

  ALTER TABLE FME_TASK_PLAN_HIST ADD OPERATION VARCHAR(255);

  ALTER TABLE FME_TASK_PLAN_HIST ADD STEP VARCHAR(255);


  -- Populate FME_STYLE in FME_TYPE with default value (adjust as needed)
  UPDATE FME_TYPE
  SET FME_STYLE = 'DFMEA'
  WHERE FME_STYLE IS NULL;

  -- Populate FME_STYLE in FME_TYPE_HIST from FME_TYPE
  UPDATE FME_TYPE_HIST
  SET FME_STYLE = (
      SELECT TOP 1 FME_STYLE
      FROM FME_TYPE
      WHERE FME_TYPE.TYPE = FME_TYPE_HIST.TYPE
      AND FME_TYPE.BUSINESS_UNIT = FME_TYPE_HIST.BUSINESS_UNIT
  )
  WHERE FME_STYLE IS NULL;

  -- =====================================================================
  -- PART 2: Configure Query Builder (m250106a.sql)
  -- =====================================================================

  DECLARE @filename varchar(10);
  DECLARE @res int;
  DECLARE @cnt int;
  DECLARE @fieldId int;
  DECLARE @opId int;
  DECLARE @opId2 int;

  SELECT @filename = 'm250106a';

  EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';

  IF @res = 1
  BEGIN
      PRINT 'skipped ' + @filename;
      RETURN;
  END;
  ELSE
  BEGIN
      PRINT 'execute ' + @filename;

      -- ----------------------------------------------------------------------
      --                      Configure Query Builder
      -- ----------------------------------------------------------------------

      -- Step 1: Create Q_OP_GROUP (points to FME_TYPE_HIST for dropdown values)
      SELECT @cnt = COUNT(*) FROM Q_OP_GROUP WHERE NAME = 'fmeStyle';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_OP_GROUP (NAME, QUERY)
          VALUES ('fmeStyle', 'SELECT DISTINCT FME_STYLE AS "VAL" FROM FME_TYPE_HIST WHERE BUSINESS_UNIT IN (:buList) AND FME_STYLE IS NOT NULL ORDER BY FME_STYLE');
          PRINT 'Created Q_OP_GROUP for fmeStyle';
      END
      ELSE
      BEGIN
          -- Update existing Q_OP_GROUP to use FME_TYPE_HIST
          UPDATE Q_OP_GROUP
          SET QUERY = 'SELECT DISTINCT FME_STYLE AS "VAL" FROM FME_TYPE_HIST WHERE BUSINESS_UNIT IN (:buList) AND FME_STYLE IS NOT NULL ORDER BY FME_STYLE'
          WHERE NAME = 'fmeStyle';
          PRINT 'Updated Q_OP_GROUP query to use FME_TYPE_HIST';
      END;

      -- Step 2: Create Q_OPERATION - TEXT_CONTAINED_IN_LIST
      SELECT @opId = ISNULL(MAX(CAST(ID AS INT)), 0) + 1 FROM Q_OPERATION;
      SELECT @cnt = COUNT(*) FROM Q_OPERATION WHERE Q_OP_GROUP_NAME = 'fmeStyle' AND DISPLAY_KEY = 'TEXT_CONTAINED_IN_LIST';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
          VALUES (CAST(@opId AS VARCHAR), 'TEXT_CONTAINED_IN_LIST', 'fmeStyle', 'col IN (snip)', 'choicemulti', 'T');
          PRINT 'Created TEXT_CONTAINED_IN_LIST operation for fmeStyle';
      END;

      -- Step 3: Create Q_OPERATION - WHICH_IS_BLANK
      SELECT @opId2 = ISNULL(MAX(CAST(ID AS INT)), 0) + 1 FROM Q_OPERATION;
      SELECT @cnt = COUNT(*) FROM Q_OPERATION WHERE Q_OP_GROUP_NAME = 'fmeStyle' AND DISPLAY_KEY = 'WHICH_IS_BLANK';
      IF @cnt < 1
      BEGIN
          INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
          VALUES (CAST(@opId2 AS VARCHAR), 'WHICH_IS_BLANK', 'fmeStyle', '(col is null or col = '''')', 'text', 'F');
          PRINT 'Created WHICH_IS_BLANK operation for fmeStyle';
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
      -- CRITICAL: DB_FIELD must point to FME_TYPE_HIST.FME_STYLE (not FME_RECORD.FME_STYLE)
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
  END;
  GO