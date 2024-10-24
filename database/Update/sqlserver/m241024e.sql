/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by:	Enosis
    date:		10/24/2024
    versions:	10.19
    issue:		2222448
    desc:		create NC_DETAIL_POP12 table if not exists
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm241024e';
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
        SET @ex = dbo.tableExists('NC_DETAIL_POP12');
        IF @ex < 1
            BEGIN
                CREATE TABLE NC_DETAIL_POP12 (
					POPUP_ID12 NUMERIC(10,0) NOT NULL,
					NCSN NUMERIC(10,0) NOT NULL,
					NC_LETTER NVARCHAR(2) NOT NULL,
					LINE_NUMBER NUMERIC(10,0) NOT NULL,
					BUSINESS_UNIT NVARCHAR(3) NOT NULL,
					REF_DESIG NVARCHAR(8),
					PART_NUMBER NVARCHAR(50),
					LOT_DATE_SN NVARCHAR(40),
					MANUFACTURER NVARCHAR(25),
					MFR_PART_NUMBER NVARCHAR(50),
					QUANTITY NUMERIC(14,4),
					FAULT_CORRECTED NVARCHAR(1),
					COMMENTS NVARCHAR(255),
					DATE_CODE NVARCHAR(20),
					PARTS_LIST_FIND_NUMBER NVARCHAR(50),
					NC_DETAIL_POP12_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
					CONSTRAINT NC_DETAIL_POP12_PK PRIMARY KEY (NC_DETAIL_POP12_PK)
                );
            END;

        SET @ex = dbo.indexExists('NC_DETAIL_POP12', 'NCDETAILPOP12001');
        IF @ex < 1
            BEGIN
                CREATE UNIQUE INDEX NCDETAILPOP12001 ON NC_DETAIL_POP12 (POPUP_ID12, BUSINESS_UNIT);
            END;
		
		SET @ex = dbo.indexExists('NC_DETAIL_POP12', 'NCDETAILPOP12002');
        IF @ex < 1
            BEGIN
                CREATE INDEX NCDETAILPOP12002 ON NC_DETAIL_POP12 (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT);
            END;
    END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO