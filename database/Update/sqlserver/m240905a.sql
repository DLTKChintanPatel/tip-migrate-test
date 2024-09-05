/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/05/2024
   versions: 10.19
      issue: 2157998
       desc: Create table NC_DIS_POPUP if not exists
*/

DECLARE @filename varchar(10);
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int

SELECT @filename = 'm240905a';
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
	
	SET @ex = dbo.tableExists('NC_DIS_POPUP');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_DIS_POPUP (
			NC_DIS_POPUP_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
			NCSN NUMERIC(10, 0) NOT NULL,
			NC_LETTER NVARCHAR(2) NOT NULL,
			LINE_NUMBER NUMERIC(10, 0) NOT NULL,
            SKETCH_REQ NVARCHAR(1) NOT NULL,
            DES_CHG_REQ NVARCHAR(1) NOT NULL,
			MAJOR_MINOR NVARCHAR(7),
			C_O_Q NVARCHAR(10),
			W_O_REQ NVARCHAR(1) NOT NULL,
			W_O_NUMBER NVARCHAR(20),
			SPEC_NUMBER NVARCHAR(16),
			PARA_NUMBER NVARCHAR(11),
			PARTS_BY_MRB NVARCHAR(22),
			T_DATE DATETIME,
			TOOL_ORDER_REQ NVARCHAR(1) NOT NULL,
			R_STATUS NVARCHAR(1) NOT NULL,
			CODE NVARCHAR(2),
            HOURS NUMERIC(10),
            COST NUMERIC(15, 4),
            MTSN NUMERIC(10, 0),
            ATTACHMENT_PATH NVARCHAR(255),
            WHO_MODIFIED NVARCHAR(8),
			DATE_MODIFIED DATETIME,
            NC_LETTER_ORD NUMERIC(10, 0),
            ENG_ORDER NVARCHAR(15),
            R_FACTOR NVARCHAR(3),
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			CONSTRAINT NC_DIS_POPUP_PK PRIMARY KEY (NC_DIS_POPUP_PK)
		);
	END;

	
	SET @ex = dbo.indexExists('NC_DIS_POPUP', 'NC_DIS_POPUP001');
	IF @ex < 1
	BEGIN
	    CREATE  INDEX NC_DIS_POPUP001 ON NC_DIS_POPUP (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT);
	END;
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
