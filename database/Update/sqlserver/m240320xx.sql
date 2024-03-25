/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 03/20/2024
    versions: 10.18.1
    issue: 2087190
    desc: Add RI Custom fields as new query builder fields for RI Process screens.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240320xx'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
IF @res = 1
BEGIN
  PRINT 'skipped ' + @filename
  RETURN
END

BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

        SELECT @ex = COUNT(1) FROM Q_FIELD WHERE ID = 1430;
        IF @ex < 1
        BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
                        VALUES (1430, 'RI_SETUP_CUST1_LABEL', 'RI_INFO_GROUP', 'text', 'RI_TRANSACT.CUSTOM1', 'F');
        END;

        SELECT @ex = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 1430 and Q_TYPE = 'RI';
        IF @ex < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
                        VALUES ('RI', 1430, 499, 'RI_INFO_GROUP', 'text', NULL, NULL);
        END;


        SELECT @ex = COUNT(1) FROM Q_FIELD WHERE ID = 1431;
        IF @ex < 1
        BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
                        VALUES (1431, 'RI_SETUP_CUST2_LABEL', 'RI_INFO_GROUP', 'text', 'RI_TRANSACT.CUSTOM2', 'F');
        END;

        SELECT @ex = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 1431 and Q_TYPE = 'RI';
        IF @ex < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
                        VALUES ('RI', 1431, 500, 'RI_INFO_GROUP', 'text', NULL, NULL);
        END;


        SELECT @ex = COUNT(1) FROM Q_FIELD WHERE ID = 1432;
        IF @ex < 1
        BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
                        VALUES (1432, 'RI_SETUP_CUST3_LABEL', 'RI_INFO_GROUP', 'text', 'RI_TRANSACT.CUSTOM3', 'F');
        END;

        SELECT @ex = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 1432 and Q_TYPE = 'RI';
        IF @ex < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
                        VALUES ('RI', 1432, 501, 'RI_INFO_GROUP', 'text', NULL, NULL);
        END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------

EXECUTE update_end_step @p_update_filename = @filename;
END
GO