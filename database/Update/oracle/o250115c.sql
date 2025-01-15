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


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o250115c';
  res := update_begin_step(filename, '10.19');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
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
    END;


    -- Update LOGINID to NULL for records in the G_USER_SETTINGS table
    -- where MODULE = 'WEB', GENERIC_NAME = 'GLOBAL_SETTING',
    -- SPECIFIC_NAME = 'LANGUAGE_PREFERENCES', and SETTING_TYPE = '7',
    -- but only if such records exist.
    BEGIN
      UPDATE G_USER_SETTINGS
      SET LOGINID = NULL
      WHERE MODULE = 'WEB'
        AND GENERIC_NAME = 'GLOBAL_SETTING'
        AND SPECIFIC_NAME = 'LANGUAGE_PREFERENCES'
        AND SETTING_TYPE = '7'
        AND EXISTS (
            SELECT 1
            FROM G_USER_SETTINGS
            WHERE MODULE = 'WEB'
              AND GENERIC_NAME = 'GLOBAL_SETTING'
              AND SPECIFIC_NAME = 'LANGUAGE_PREFERENCES'
              AND SETTING_TYPE = '7'
        );
    END;


	  
      -- Remove duplicate records from G_USER_SETTINGS table
      EXECUTE IMMEDIATE '
        DELETE FROM G_USER_SETTINGS
        WHERE G_USER_SETTINGS_PK NOT IN (
            SELECT MIN(G_USER_SETTINGS_PK)
            FROM G_USER_SETTINGS
            GROUP BY LOGINID, MODULE, GENERIC_NAME, SPECIFIC_NAME, S_DATA, VERSION
        )';

	  
	  -- Create a unique index on G_USER_SETTINGS to prevent future duplicates
    BEGIN
      EXECUTE IMMEDIATE 
        'CREATE UNIQUE INDEX G_USER_SETTINGS006 ON G_USER_SETTINGS (LOGINID, MODULE, GENERIC_NAME, SPECIFIC_NAME, S_DATA, VERSION)';
      EXCEPTION
        WHEN object_exists THEN NULL;
    END;

	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/

Exit;