/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   date: 11/15/2024
   versions: 10.19
   issue: 2172178
   desc: Add Next PM Due Date to GT master and GT process  Fast Find Tab Dropdown
*/

-- Drop the procedure if it already exists
IF OBJECT_ID('AddNextPMDueDateFastFindTab', 'P') IS NOT NULL
BEGIN
    DROP PROCEDURE AddNextPMDueDateFastFindTab;
END;
GO

-- Procedure to add Date Next PM Due to the Fast Find Tab
CREATE PROCEDURE AddNextPMDueDateFastFindTab
    @qFieldId INT,                            
    @qFieldGroupingKey NVARCHAR(50),           
    @qFieldDbField NVARCHAR(349),                 
    @qType NVARCHAR(20),                           
    @qTypeFieldsQOrder INT,                     
    @qTypeFieldsGroupingKey NVARCHAR(50)
AS
BEGIN
    DECLARE @displayKey NVARCHAR(50) = 'DATE_NEXT_PM_DUE';  
    DECLARE @qOpGroupName NVARCHAR(20) = 'date';
    DECLARE @mruName NVARCHAR(30) = NULL;
    DECLARE @modalName NVARCHAR(120) = NULL;
    DECLARE @qTypeQuickfieldQOrder INT;

    DECLARE @cnt INT;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = @qFieldId;
    IF @cnt < 1 
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
        VALUES (@qFieldId, @displayKey, @qFieldGroupingKey, 'date', @qFieldDbField, 'F');
    END;
    -- If the record exists, check if DISPLAY_KEY is not 'DATE_NEXT_PM_DUE' and update it
    ELSE
    BEGIN
        UPDATE Q_FIELD 
        SET DISPLAY_KEY = @displayKey
        WHERE ID = @qFieldId 
        AND DISPLAY_KEY != @displayKey;
    END;

    
    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = @qType AND Q_FIELD_ID = @qFieldId;
    IF @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
        VALUES (@qType, @qFieldId, @qTypeFieldsQOrder, @qTypeFieldsGroupingKey, @qOpGroupName, @mruName, @modalName);
    END;

    -- Calculate the Q_ORDER value
    SELECT @qTypeQuickfieldQOrder = ISNULL(MAX(Q_ORDER), 0) + 1
    FROM Q_TYPE_QUICKFIELD
    WHERE Q_TYPE = @qType;
    
    SELECT @cnt = COUNT(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = @qType AND Q_FIELD_ID = @qFieldId;
    IF @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES (@qType, @qFieldId, @qTypeQuickfieldQOrder, @qOpGroupName, @mruName, @modalName);
    END;
END;
GO




DECLARE @filename NVARCHAR(10);
DECLARE @res INT;
DECLARE @ex INT;
SELECT @filename = 'm241115a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;
ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

    

    -- Add Next PM Date to the Fast Find Tab for GT Master 
    EXEC AddNextPMDueDateFastFindTab 
    @qFieldId = 883, 
    @qFieldGroupingKey = 'GT_MASTER_GROUP',
    @qFieldDbField = 'GT_PREVENT_MAINTENANCE.NEXT_PM_DATE',
    @qType = 'GT_MS', 
    @qTypeFieldsQOrder = 43, 
    @qTypeFieldsGroupingKey = NULL;

    -- Add Next PM Date to the Fast Find Tab for GT Process
    EXEC AddNextPMDueDateFastFindTab 
    @qFieldId = 1259, 
    @qFieldGroupingKey = 'GT_PROCESS_GROUP',
    @qFieldDbField = 'GT_PREVENT_MAINTENANCE.NEXT_PM_DATE',
    @qType = 'GT_PR', 
    @qTypeFieldsQOrder = 42, 
    @qTypeFieldsGroupingKey = NULL;

    


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO

-- Drop the procedure if it already exists
IF OBJECT_ID('AddNextPMDueDateFastFindTab', 'P') IS NOT NULL
BEGIN
    DROP PROCEDURE AddNextPMDueDateFastFindTab;
END;
GO