/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2025
	mods by: Enosis
	date: 03/04/2025
	versions: 10.19
	issue: 2336412
	desc: This script updates the database by removing bad data from the 
          G_SAMPLE_PLANS_EXT table and add a unique index for the column G_SAMPLE_PLANS_PK
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm250304a'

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

        -- Remove multiple record having same G_SAMPLE_PLANS_PK keeping the latest revised one from G_SAMPLE_PLANS_EXT table
        SET @ex = dbo.tableExists('G_SAMPLE_PLANS_EXT');
        IF @ex > 0
        BEGIN
            WITH RankedRecords AS (
                SELECT G_SAMPLE_PLANS_PK,
                    DATE_REVISED,
                    ROW_NUMBER() OVER (PARTITION BY G_SAMPLE_PLANS_PK ORDER BY DATE_REVISED DESC) AS rn
                FROM G_SAMPLE_PLANS_EXT
            )
            DELETE FROM G_SAMPLE_PLANS_EXT
            WHERE G_SAMPLE_PLANS_PK IN (
                SELECT G_SAMPLE_PLANS_PK
                FROM RankedRecords
                WHERE rn > 1
            )
            AND DATE_REVISED < (
                SELECT MAX(DATE_REVISED)
                FROM RankedRecords rr
                WHERE rr.G_SAMPLE_PLANS_PK = G_SAMPLE_PLANS_EXT.G_SAMPLE_PLANS_PK
            );
		END;
		

        -- Create a unique index on G_SAMPLE_PLANS_EXT table to prevent multiple entries for same G_SAMPLE_PLANS_PK
        SET @ex = dbo.indexExists('G_SAMPLE_PLANS_EXT', 'G_SAMPLE_PLANS_EXT_PK');
        IF @ex < 1
        BEGIN
            CREATE UNIQUE INDEX G_SAMPLE_PLANS_EXT_PK ON G_SAMPLE_PLANS_EXT (G_SAMPLE_PLANS_PK);
        END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		EXECUTE update_end_step @p_update_filename = @filename;
	END
GO