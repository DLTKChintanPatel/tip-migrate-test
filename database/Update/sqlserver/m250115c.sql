/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2024
	mods by: Enosis
	date: 12/27/2024
	versions: 10.19
	issue: 2274717
	desc: This script updates the database by removing duplicate entries in the 
          G_USER_SETTINGS table for specific conditions and adds a unique index 
          to ensure no future duplicates for the specified columns.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm250115c'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
	BEGIN
		PRINT 'skipped ' + @filename 
		RETURN
	END
ELSE
	BEGIN
		PRINT 'execute ' + @filename
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------


		-- Deletes duplicate records from the G_USER_SETTINGS table where MODULE = 'WEB',
		-- GENERIC_NAME = 'GLOBAL_SETTING', SPECIFIC_NAME = 'LANGUAGE_PREFERENCES', and SETTING_TYPE = '7',
		-- ensuring that only the record with the minimum G_USER_SETTINGS_PK is retained.
		BEGIN
			DELETE FROM G_USER_SETTINGS
			WHERE G_USER_SETTINGS_PK NOT IN (
				SELECT MIN(G_USER_SETTINGS_PK)
				FROM G_USER_SETTINGS
				WHERE MODULE = 'WEB'
				AND GENERIC_NAME = 'GLOBAL_SETTING'
				AND SPECIFIC_NAME = 'LANGUAGE_PREFERENCES'
				AND SETTING_TYPE = '7'
				GROUP BY MODULE, GENERIC_NAME, SPECIFIC_NAME, SETTING_TYPE
			)
			AND MODULE = 'WEB'
			AND GENERIC_NAME = 'GLOBAL_SETTING'
			AND SPECIFIC_NAME = 'LANGUAGE_PREFERENCES'
			AND SETTING_TYPE = '7';
		END

		-- Check if a record exists in the G_USER_SETTINGS table 
		-- where MODULE = 'WEB', GENERIC_NAME = 'GLOBAL_SETTING',
		-- SPECIFIC_NAME = 'LANGUAGE_PREFERENCES', and SETTING_TYPE = '7'.
		-- If such a record exists, update the LOGINID field to NULL.
		IF EXISTS (
			SELECT 1
			FROM G_USER_SETTINGS
			WHERE MODULE = 'WEB'
			AND GENERIC_NAME = 'GLOBAL_SETTING'
			AND SPECIFIC_NAME = 'LANGUAGE_PREFERENCES'
			AND SETTING_TYPE = '7'
		)
		BEGIN
			UPDATE G_USER_SETTINGS
			SET LOGINID = NULL
			WHERE MODULE = 'WEB'
			AND GENERIC_NAME = 'GLOBAL_SETTING'
			AND SPECIFIC_NAME = 'LANGUAGE_PREFERENCES'
			AND SETTING_TYPE = '7';
		END

		

        -- Remove duplicate records from G_USER_SETTINGS table
        BEGIN
             
            DELETE FROM G_USER_SETTINGS
            WHERE G_USER_SETTINGS_PK NOT IN (
                SELECT MIN(G_USER_SETTINGS_PK)
                FROM G_USER_SETTINGS
                GROUP BY LOGINID, MODULE, GENERIC_NAME, SPECIFIC_NAME, S_DATA, VERSION
            );


		END
		
        -- Create a unique index on G_USER_SETTINGS to prevent future duplicates
        BEGIN
            IF NOT EXISTS (SELECT * FROM SYSINDEXES WHERE NAME = 'G_USER_SETTINGS006')
                CREATE UNIQUE INDEX G_USER_SETTINGS006 ON G_USER_SETTINGS (LOGINID, MODULE, GENERIC_NAME, SPECIFIC_NAME, S_DATA, VERSION);   
        END

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		EXECUTE update_end_step @p_update_filename = @filename;
	END
GO