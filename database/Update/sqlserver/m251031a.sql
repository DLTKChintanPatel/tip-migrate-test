/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Krishna Mittal
   date: 10/31/2025
   versions: 10.20
   issue: TFS-2093937
   desc: Task 2.1 - Add HOST_MANAGED column to G_ROUTE_CODE table
         This column indicates whether a routing is managed by the host ERP system.
*/

DECLARE @filename varchar(10)
DECLARE @res int

SET @filename = 'm251031a'
EXEC @res = update_begin_step @filename, '10.20'

IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename
    RETURN
END

PRINT 'execute ' + @filename

-- ----------------------------------------------------------------------
--			Put all SQL statements here
-- ----------------------------------------------------------------------

-- First batch
-- Add HOST_MANAGED column to G_ROUTE_CODE table if it doesn't exist
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[G_ROUTE_CODE]') AND name = 'HOST_MANAGED')
BEGIN
    ALTER TABLE G_ROUTE_CODE ADD HOST_MANAGED VARCHAR(1) DEFAULT 'F'
    PRINT 'Added HOST_MANAGED column to G_ROUTE_CODE table'

    -- Add extended property for column description
    EXEC sp_addextendedproperty
        @name = N'MS_Description',
        @value = N'Host Managed Flag: Indicates if this routing is managed by the host ERP system (T/F). When T, routing was created/imported from host system and certain fields may be read-only.',
        @level0type = N'SCHEMA', @level0name = N'dbo',
        @level1type = N'TABLE',  @level1name = N'G_ROUTE_CODE',
        @level2type = N'COLUMN', @level2name = N'HOST_MANAGED'
    PRINT 'Added description to G_ROUTE_CODE.HOST_MANAGED column'
END
ELSE
BEGIN
    PRINT 'Column HOST_MANAGED already exists in G_ROUTE_CODE, skipping...'
END
GO -- First batch ends

-- Second batch starts
-- Update existing records where hostOrganization is populated to set HOST_MANAGED = 'T'
-- This assumes that existing records with host organization data were imported from host
-- Check if column exists before attempting update (in case this batch runs separately)
IF EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[G_ROUTE_CODE]') AND name = 'HOST_MANAGED')
BEGIN
    UPDATE G_ROUTE_CODE
    SET HOST_MANAGED = 'T'
    WHERE HOST_ORGANIZATION IS NOT NULL
      AND (HOST_MANAGED IS NULL OR HOST_MANAGED = 'F')
    PRINT 'Updated existing G_ROUTE_CODE records with HOST_ORGANIZATION to set HOST_MANAGED = T'
END

-- The @filename variable declared in line 12 will be undefined in the second batch
DECLARE @filename varchar(10)
SET @filename = 'm251031a'

-- ----------------------------------------------------------------------
--			End of SQL statements
-- ----------------------------------------------------------------------

EXEC update_end_step @filename
GO -- Second batch ends
