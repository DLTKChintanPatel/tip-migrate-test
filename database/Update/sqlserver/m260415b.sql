/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Krishna Mittal
       date: 04/15/2026
   versions: 10.20
      issue: 2647782
       desc: Add HOST_LAST_IMPORT_DATE (G_VENDOR) to SM Q_TYPE_FIELDS and
             Q_TYPE_QUICKFIELD. The prior script (m250509a) hardcoded ID=1437
             which may have been taken by IP_TYPE on some databases, preventing
             HOST_LAST_IMPORT_DATE from being inserted into Q_FIELD.
*/

DECLARE @filename   VARCHAR(10);
DECLARE @res        INT;
DECLARE @cnt        INT;
DECLARE @newId      INT;
DECLARE @fieldId    INT;
DECLARE @qOrder     INT;
DECLARE @quickOrder INT;

SELECT @filename = 'm260415b';

EXECUTE @res = update_begin_step
    @p_update_filename = @filename,
    @p_version = '10.20';

IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    RETURN;
END
ELSE
BEGIN
    PRINT 'execute ' + @filename;

    -- ----------------------------------------------------------------------
    -- Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Insert Q_FIELD for G_VENDOR.HOST_LAST_IMPORT_DATE if it does not exist
    SELECT @cnt = COUNT(1) FROM Q_FIELD
    WHERE DB_FIELD = 'G_VENDOR.HOST_LAST_IMPORT_DATE'
      AND DISPLAY_KEY = 'HOST_LAST_IMPORT_DATE';

    IF @cnt < 1
    BEGIN
        SELECT @newId = MAX(ID) + 1 FROM Q_FIELD WHERE ID < 100000;
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES (@newId, 'HOST_LAST_IMPORT_DATE', 'SUPPLIER_INFO_GROUP', 'date', 'G_VENDOR.HOST_LAST_IMPORT_DATE', 'F');
    END;

    -- Get the field ID (newly inserted or pre-existing)
    SELECT @fieldId = ID FROM Q_FIELD
    WHERE DB_FIELD = 'G_VENDOR.HOST_LAST_IMPORT_DATE'
      AND DISPLAY_KEY = 'HOST_LAST_IMPORT_DATE';

    -- Add to SM Q_TYPE_FIELDS if not already present
    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS
    WHERE Q_TYPE = 'SM' AND Q_FIELD_ID = @fieldId;

    IF @cnt < 1
    BEGIN
        SELECT @qOrder = MAX(Q_ORDER) + 1 FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'SM';
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES ('SM', @fieldId, @qOrder, 'SUPPLIER_INFO_GROUP', 'date', null, null);
    END;

    -- Add to SM Q_TYPE_QUICKFIELD if not already present
    SELECT @cnt = COUNT(1) FROM Q_TYPE_QUICKFIELD
    WHERE Q_TYPE = 'SM' AND Q_FIELD_ID = @fieldId;

    IF @cnt < 1
    BEGIN
        SELECT @quickOrder = MAX(Q_ORDER) + 1 FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'SM';
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
        VALUES ('SM', @fieldId, @quickOrder, null, null);
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
