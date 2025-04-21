/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   date: 10/23/2024
   versions: 10.19
   issue: 2187853
   desc: Add Program Code to the Fast Find Tab for AM, CA, RI, and NC. 
*/

SET DEFINE OFF;

DECLARE	
	editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);

-- Create the procedure to add program code to the Fast Find Tab
BEGIN 
	EXECUTE IMMEDIATE 
		'CREATE OR REPLACE PROCEDURE addProgramCodeToFastFindTab (
			qFieldId                IN  NUMBER,
			qFieldGroupingKey       IN  NVARCHAR2,
			qFieldDbField           IN  NVARCHAR2,
			qType                   IN  NVARCHAR2,
			qTypeFieldsQOrder       IN  NUMBER,
			qTypeFieldsGroupingKey  IN  NVARCHAR2 DEFAULT NULL
		) AS
			displayKey                  NVARCHAR2(50) := ''PROGRAM_CODE'';
			qOpGroupName                NVARCHAR2(20) := ''textfind'';
			mruName                     NVARCHAR2(30) := NULL;
			modalName                   NVARCHAR2(120) := ''programFindForm'';
			qTypeQuickfieldQOrder       NUMBER;
		BEGIN
			
			BEGIN
				INSERT INTO Q_FIELD (Q_FIELD.ID, Q_FIELD.DISPLAY_KEY, Q_FIELD.GROUPING_KEY, Q_FIELD.Q_OP_GROUP_NAME, Q_FIELD.DB_FIELD, Q_FIELD.FORCE_UPPER)
				VALUES (qFieldId, displayKey, qFieldGroupingKey, ''text'', qFieldDbField, ''T'');
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					-- If the record exists, check if DISPLAY_KEY is not ''PROGRAM_CODE'' and update it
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
	filename := 'o241023a';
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
		

        -- Add Program Code to Fast Find Tab for AM
        addProgramCodeToFastFindTab (
            qFieldId => 38, 
            qFieldGroupingKey => 'AUDIT_INFO_GROUP',
            qFieldDbField => 'AM_RECORD.PROGRAM_CODE',
            qType => 'AM', 
            qTypeFieldsQOrder => 19
        );

        -- Add Program Code to Fast Find Tab for CA
        addProgramCodeToFastFindTab (
            qFieldId => 75, 
            qFieldGroupingKey => 'CA_INFO_GROUP',
            qFieldDbField => 'CORRECT.CA_PROGRAMCODE',
            qType => 'CA', 
            qTypeFieldsQOrder => 32
        );

        -- Add Program Code to Fast Find Tab for RI
        addProgramCodeToFastFindTab (
            qFieldId => 851, 
            qFieldGroupingKey => 'RI_INFO_GROUP',
            qFieldDbField => 'RI_RECORD.PROGRAM_CODE',
            qType => 'RI', 
            qTypeFieldsQOrder => 305
        );

        -- Add Program Code to Fast Find Tab for NC
        addProgramCodeToFastFindTab (
            qFieldId => 138, 
            qFieldGroupingKey => 'NC_INFO_GROUP',
            qFieldDbField => 'NONCONFORM.NC_PROGRAMCODE',
            qType => 'NC', 
            qTypeFieldsQOrder => 41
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
    EXECUTE IMMEDIATE 'DROP PROCEDURE AddProgramCodeToFastFindTab';
EXCEPTION
    WHEN procedure_not_exist THEN
        NULL;
END;
/
EXIT;










