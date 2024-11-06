/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date:11/06/2024
    versions: 10.19
    issue: 2265104
    desc: create tables AM_MARINE_LOCATION_POPUP if not exists
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm241106b';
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
	
    BEGIN
        SET @ex = dbo.tableExists('AM_MARINE_LOCATION_POPUP');
        IF @ex < 1
            BEGIN
                CREATE TABLE AM_MARINE_LOCATION_POPUP (
                    AM_MARINE_LOCATION_POPUP_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
                    BUSINESS_UNIT NVARCHAR(3) NOT NULL,
                    AMSN NUMERIC(10, 0) NOT NULL,
                    ABOVE_BELOW_DECK_LEVEL NVARCHAR(1),
                    AFT_FORWARD_FRAME NVARCHAR(1),
                    COMPARTMENT1 NVARCHAR(40),
                    COMPARTMENT2 NVARCHAR(40),
                    COMPARTMENT3 NVARCHAR(40),
                    COMPARTMENT4 NVARCHAR(40),
                    COMPARTMENT5 NVARCHAR(40),
                    COMPARTMENT6 NVARCHAR(40),
                    DATE_MODIFIED DATETIME,
                    DECK_DIMENSION NVARCHAR(30),
                    DECK_LEVEL NVARCHAR(20),
                    FRAME_DIMENSION NVARCHAR(30),
                    FRAME_NUMBER NVARCHAR(20),
                    LOCATION_COMMENT_MTSN NUMERIC(10),
                    LONGITUDINAL NVARCHAR(20),
                    LONGITUDINAL_DIMENSION NVARCHAR(30),
                    MODULE NVARCHAR(3),
                    PORT_CENTER_STARBOARD_FRAME NVARCHAR(1),
                    WHO_MODIFIED NVARCHAR(8),

                    CONSTRAINT AM_MARINE_LOCATION_POPUP_PK PRIMARY KEY (AM_MARINE_LOCATION_POPUP_PK)
                );
            END;

        
        SET @ex = dbo.indexExists('AM_MARINE_LOCATION_POPUP', 'AM_MARINE_LOCATION_POPUP001');
        IF @ex < 1
            BEGIN
                CREATE UNIQUE INDEX AM_MARINE_LOCATION_POPUP001 ON AM_MARINE_LOCATION_POPUP (AMSN, BUSINESS_UNIT);
            END;
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
