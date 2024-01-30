/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 12/14/2023
   versions: 10.18
      issue: 2026445
       desc: Create NC_5WHY_POPUP and NC_5WHY_POPUP_AUDIT table.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cnt int;
DECLARE @ex int

SELECT @filename = 'm231214c';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	
	SET @ex = dbo.tableExists('NC_5WHY_POPUP');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_5WHY_POPUP (
			NC_5WHY_POPUP_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
			NC_LETTER NVARCHAR(2) NOT NULL,
			NC_LETTER_ORD NUMERIC(10, 0),
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			NCSN NUMERIC(10, 0) NOT NULL,
			WHO_MODIFIED NVARCHAR(8),
			DATE_MODIFIED DATETIME,
			R_STATUS NVARCHAR(1) NOT NULL,
			REVISION NUMERIC(10, 0) NOT NULL,
			ROOT_CAUSE_MTSN NUMERIC(10, 0),
			WHY_1_MTSN NUMERIC(10, 0),
			WHY_2_MTSN NUMERIC(10, 0),
			WHY_3_MTSN NUMERIC(10, 0),
			WHY_4_MTSN NUMERIC(10, 0),
			WHY_5_MTSN NUMERIC(10, 0),
			CONSTRAINT NC_5WHY_POPUP_PK PRIMARY KEY (NC_5WHY_POPUP_PK)
		);
	END;

	
	SET @ex = dbo.indexExists('NC_5WHY_POPUP', 'NC_5WHY_POPUP001');
	IF @ex < 1
	BEGIN
	    CREATE  INDEX NC_5WHY_POPUP001 ON NC_5WHY_POPUP (NCSN, NC_LETTER, BUSINESS_UNIT);
	END;
	
	
	
	
	
	SET @ex = dbo.tableExists('NC_5WHY_POPUP_AUDIT');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_5WHY_POPUP_AUDIT (
			NC_5WHY_POPUP_AUDIT_PK  NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
			NC_5WHY_POPUP_PK NUMERIC(10, 0),
			NC_LETTER NVARCHAR(2) NOT NULL,
			NC_LETTER_ORD NUMERIC(10, 0),
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			NCSN NUMERIC(10, 0) NOT NULL,
			WHO_MODIFIED NVARCHAR(8),
			DATE_MODIFIED DATETIME,
			R_STATUS NVARCHAR(1) NOT NULL,
			REVISION NUMERIC(10, 0) NOT NULL,
			ROOT_CAUSE_MTSN NUMERIC(10, 0),
			WHY_1_MTSN NUMERIC(10, 0),
			WHY_2_MTSN NUMERIC(10, 0),
			WHY_3_MTSN NUMERIC(10, 0),
			WHY_4_MTSN NUMERIC(10, 0),
			WHY_5_MTSN NUMERIC(10, 0),
			CONSTRAINT NC_5WHY_POPUP_AUDIT_PK PRIMARY KEY (NC_5WHY_POPUP_AUDIT_PK)
		);
	END;

	SET @ex = dbo.indexExists('NC_5WHY_POPUP_AUDIT', 'NC_5WHY_AUDIT_POPUP001');
	IF @ex < 1
	BEGIN
	    CREATE  INDEX NC_5WHY_AUDIT_POPUP001 ON NC_5WHY_POPUP_AUDIT (NCSN, NC_LETTER, BUSINESS_UNIT);
	END;
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
