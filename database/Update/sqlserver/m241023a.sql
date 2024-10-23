/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   date: 10/23/2024
   versions: 10.19
   issue: 2187853
   desc: Add Program Code to the Fast Find Tab for AM, CA, RI, and NC. 
*/

-- Drop the procedure if it already exists
IF OBJECT_ID('AddProgramCodeToFastFindTab', 'P') IS NOT NULL
BEGIN
    DROP PROCEDURE AddProgramCodeToFastFindTab;
END;
GO

-- Procedure to add program / program code to the Fast Find Tab
CREATE PROCEDURE addProgramCodeToFastFindTab
    @qFieldId INT,                            
    @qFieldGroupingKey NVARCHAR(50),           
    @qFieldDbField NVARCHAR(349),                 
    @qType NVARCHAR(20),                           
    @qTypeFieldsQOrder INT,                     
    @qTypeFieldsGroupingKey NVARCHAR(50)
AS
BEGIN
    DECLARE @displayKey NVARCHAR(50) = 'PROGRAM_CODE';  
    DECLARE @qOpGroupName NVARCHAR(20) = 'textfind';
    DECLARE @mruName NVARCHAR(30) = NULL;
    DECLARE @modalName NVARCHAR(120) = 'programFindForm';
    DECLARE @qTypeQuickfieldQOrder INT;

    DECLARE @cnt INT;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = @qFieldId;
    IF @cnt < 1 
    BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
        VALUES (@qFieldId, @displayKey, @qFieldGroupingKey, 'text', @qFieldDbField, 'T');
    END;
    -- If the record exists, check if DISPLAY_KEY is not 'PROGRAM_CODE' and update it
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
SELECT @filename = 'm241023a';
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

    

    -- Add Program Code to the Fast Find Tab for AM
    EXEC addProgramCodeToFastFindTab 
    @qFieldId = 38, 
    @qFieldGroupingKey = 'AUDIT_INFO_GROUP',
    @qFieldDbField = 'AM_RECORD.PROGRAM_CODE',
    @qType = 'AM', 
    @qTypeFieldsQOrder = 19, 
    @qTypeFieldsGroupingKey = NULL;

    -- Add Program Code to the Fast Find Tab for CA
    EXEC addProgramCodeToFastFindTab 
    @qFieldId = 75, 
    @qFieldGroupingKey = 'CA_INFO_GROUP',
    @qFieldDbField = 'CORRECT.CA_PROGRAMCODE',
    @qType = 'CA', 
    @qTypeFieldsQOrder = 32, 
    @qTypeFieldsGroupingKey = NULL;

     -- Add Program Code to the Fast Find Tab for RI
    EXEC addProgramCodeToFastFindTab 
    @qFieldId = 851, 
    @qFieldGroupingKey = 'RI_INFO_GROUP',
    @qFieldDbField = 'RI_RECORD.PROGRAM_CODE',
    @qType = 'RI', 
    @qTypeFieldsQOrder = 305, 
    @qTypeFieldsGroupingKey = 'RI_INFO_GROUP';

     -- Add Program Code to the Fast Find Tab for NC
    EXEC addProgramCodeToFastFindTab 
    @qFieldId = 138, 
    @qFieldGroupingKey = 'NC_INFO_GROUP',
    @qFieldDbField = 'NONCONFORM.NC_PROGRAMCODE',
    @qType = 'NC', 
    @qTypeFieldsQOrder = 41, 
    @qTypeFieldsGroupingKey = NULL;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO

-- Drop the procedure if it already exists
IF OBJECT_ID('AddProgramCodeToFastFindTab', 'P') IS NOT NULL
BEGIN
    DROP PROCEDURE AddProgramCodeToFastFindTab;
END;
GO