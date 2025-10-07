  /*
     Quality Database Modification SQL Script
     Copyright (C) TIP Technologies, Inc. 1989-2025
      mods by: TIP Technologies
         date: 07/10/2025
     versions: 10.19.6
        issue: 2277154
         desc: Add "IP Type" field to Query Builder with predefined values from IP_TYPE table
  */

  DECLARE @filename varchar(10);
  DECLARE @res int;
  DECLARE @cnt int;
  DECLARE @fieldId int;
  DECLARE @opId int;

  SELECT @filename = 'm250107a';
  EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.6';
  IF @res = 1
  BEGIN
        PRINT 'skipped ' + @filename;
        RETURN;
  END;

  ELSE
  BEGIN
        PRINT 'execute ' + @filename;
        -- ----------------------------------------------------------------------
        --                      Put all SQL statements here
        -- ----------------------------------------------------------------------

        -- Step 1: Create Q_OP_GROUP
        SELECT @cnt = COUNT(*) FROM Q_OP_GROUP WHERE NAME = 'ipTypeCode';
        IF @cnt < 1
        BEGIN
                INSERT INTO Q_OP_GROUP (NAME, QUERY)
                VALUES ('ipTypeCode', 'SELECT TYPE_CODE AS "VAL" FROM IP_TYPE WHERE BUSINESS_UNIT IN (:buList) AND R_STATUS = ''A'' ORDER BY TYPE_ORDER, TYPE_CODE');
        END;

        -- Step 2: Create Q_OPERATION
        SELECT @opId = ISNULL(MAX(CAST(ID AS INT)), 0) + 1 FROM Q_OPERATION;
        SELECT @cnt = COUNT(*) FROM Q_OPERATION WHERE ID = CAST(@opId AS VARCHAR) AND Q_OP_GROUP_NAME = 'ipTypeCode';
        IF @cnt < 1
        BEGIN
                INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
                VALUES (CAST(@opId AS VARCHAR), 'TEXT_CONTAINED_IN_LIST', 'ipTypeCode', 'col IN (snip)', 'choicemulti', 'T');
        END;

        -- Step 3: Create Q_FIELD
        SELECT @fieldId = ISNULL(MAX(ID), 0) + 1 FROM Q_FIELD WHERE ID < 100000;
        SELECT @cnt = COUNT(*) FROM Q_FIELD WHERE ID = @fieldId;
        IF @cnt < 1
        BEGIN
                INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
                VALUES (@fieldId, 'IP_TYPE', 'IP_GROUP', 'text', 'IP_RECORD.TYPE_CODE', 'F');
        END
        ELSE
        BEGIN
                SELECT @fieldId = ID FROM Q_FIELD WHERE DISPLAY_KEY = 'IP_TYPE';
        END;

        -- Step 4: Create Q_TYPE_QUICKFIELD
        SELECT @cnt = COUNT(*) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'IP' AND Q_FIELD_ID = @fieldId;
        IF @cnt < 1
        BEGIN
                INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
                VALUES ('IP', @fieldId, 9, 'ipTypeCode', NULL, NULL);
        END;

        -- Step 5: Create Q_TYPE_FIELDS
        SELECT @cnt = COUNT(*) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'IP' AND Q_FIELD_ID = @fieldId;
        IF @cnt < 1
        BEGIN
                INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
                VALUES ('IP', @fieldId, 80, 'IP_GROUP', 'ipTypeCode', NULL, NULL);
        END;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        EXECUTE update_end_step @p_update_filename = @filename;
  END;

  GO