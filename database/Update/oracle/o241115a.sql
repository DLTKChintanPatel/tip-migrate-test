/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   date: 11/15/2024
   versions: 10.19
   issue: 2172178
   desc: Add Next PM Due Date to GT master and GT process Fast Find Tab Dropdown
*/

SET DEFINE OFF;

DECLARE	
	editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);

BEGIN 
	EXECUTE IMMEDIATE
		-- Create the procedure to add PM Due Date to the Fast Find Tab
		'CREATE OR REPLACE PROCEDURE AddNextPMDueDateFastFindTab (
			qFieldId                IN  NUMBER,
			qFieldGroupingKey       IN  NVARCHAR2,
			qFieldDbField           IN  NVARCHAR2,
			qType                   IN  NVARCHAR2,
			qTypeFieldsQOrder       IN  NUMBER,
			qTypeFieldsGroupingKey  IN  NVARCHAR2 DEFAULT NULL
		) AS
			displayKey                  NVARCHAR2(50) := ''DATE_NEXT_PM_DUE'';
			qOpGroupName                NVARCHAR2(20) := ''date'';
			mruName                     NVARCHAR2(30) := NULL;
			modalName                   NVARCHAR2(120) := NULL;
			qTypeQuickfieldQOrder       NUMBER;
		BEGIN
			
			BEGIN
				INSERT INTO Q_FIELD (Q_FIELD.ID, Q_FIELD.DISPLAY_KEY, Q_FIELD.GROUPING_KEY, Q_FIELD.Q_OP_GROUP_NAME, Q_FIELD.DB_FIELD, Q_FIELD.FORCE_UPPER)
				VALUES (qFieldId, displayKey, qFieldGroupingKey, ''date'', qFieldDbField, ''F'');
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					-- If the record exists, check if DISPLAY_KEY is not ''DATE_NEXT_PM_DUE'' and update it
					UPDATE Q_FIELD
					SET Q_FIELD.DISPLAY_KEY = displayKey
					WHERE Q_FIELD.ID = qFieldId AND Q_FIELD.DISPLAY_KEY != displayKey;
			END;

			
			BEGIN
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE_FIELDS.Q_TYPE, Q_TYPE_FIELDS.Q_FIELD_ID, Q_TYPE_FIELDS.Q_ORDER, Q_TYPE_FIELDS.GROUPING_KEY, Q_TYPE_FIELDS.Q_OP_GROUP_NAME, Q_TYPE_FIELDS.MRU_NAME, Q_TYPE_FIELDS.MODAL_NAME)
				VALUES (qType, qFieldId, qTypeFieldsQOrder, qTypeFieldsGroupingKey, qOpGroupName, mruName, modalName);
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					NULL;
			END;

			-- Calculate the Q_ORDER value for Q_TYPE_QUICKFIELD
			BEGIN
				SELECT NVL(MAX(Q_TYPE_QUICKFIELD.Q_ORDER), 0) + 1 
				INTO qTypeQuickfieldQOrder
				FROM Q_TYPE_QUICKFIELD 
				WHERE Q_TYPE_QUICKFIELD.Q_TYPE = qType;
			EXCEPTION
				WHEN NO_DATA_FOUND THEN
					qTypeQuickfieldQOrder := 1;
			END;

			
			BEGIN
				INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE_QUICKFIELD.Q_TYPE, Q_TYPE_QUICKFIELD.Q_FIELD_ID, Q_TYPE_QUICKFIELD.Q_ORDER, Q_TYPE_QUICKFIELD.Q_OP_GROUP_NAME, Q_TYPE_QUICKFIELD.MRU_NAME, Q_TYPE_QUICKFIELD.MODAL_NAME)
				VALUES (qType, qFieldId, qTypeQuickfieldQOrder, qOpGroupName, mruName, modalName);
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					NULL;
			END;
		END;';
	EXCEPTION
		WHEN editionable_error THEN NULL;

END;
/



DECLARE 
    filename NVARCHAR2(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
	filename := 'o241115a';
	res := update_begin_step(filename, '10.19');
	IF res = 1 THEN
	BEGIN
		DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
		RETURN;
	END;
	ELSE
	BEGIN
		DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		

        -- Add Next PM Date to the Fast Find Tab for GT Master 
        AddNextPMDueDateFastFindTab (
            qFieldId => 883, 
            qFieldGroupingKey => 'GT_MASTER_GROUP',
            qFieldDbField => 'GT_PREVENT_MAINTENANCE.NEXT_PM_DATE',
            qType => 'GT_MS', 
            qTypeFieldsQOrder => 43
        );

        -- Add Next PM Date to the Fast Find Tab for GT Process
        AddNextPMDueDateFastFindTab (
            qFieldId => 1259, 
            qFieldGroupingKey => 'GT_PROCESS_GROUP',
            qFieldDbField => 'GT_PREVENT_MAINTENANCE.NEXT_PM_DATE',
            qType => 'GT_PR', 
            qTypeFieldsQOrder => 42
        );

        
    



		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		COMMIT;
	END;
	END IF;
END;
/

-- Drop the procedure after use
DECLARE
    procedure_not_exist EXCEPTION;
    PRAGMA EXCEPTION_INIT(procedure_not_exist, -4043);
BEGIN
    EXECUTE IMMEDIATE 'DROP PROCEDURE AddNextPMDueDateFastFindTab';
EXCEPTION
    WHEN procedure_not_exist THEN
        NULL;
END;
/
EXIT;










