/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 8/15/2024
   versions: 10.19
      issue: 2203547
       desc: Increase length of CANUMBER and WC_CODE columns of NC_CA_POPUP table 
       or create table NC_CA_POPUP if not exists
*/

DECLARE @filename varchar(10);
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int

SELECT @filename = 'm240815a';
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
	
	SET @ex = dbo.tableExists('NC_CA_POPUP');
	IF @ex >= 1
	BEGIN
	    SET @ex2 = dbo.columnExists('NC_CA_POPUP','CANUMBER');
		IF @ex2 >= 1
		BEGIN
			ALTER TABLE NC_CA_POPUP ALTER COLUMN CANUMBER NVARCHAR(19)
		END
	END 

	SET @ex = dbo.tableExists('NC_CA_POPUP');
	IF @ex >= 1
	BEGIN
		SET @ex2 = dbo.columnExists('NC_CA_POPUP','WC_CODE');
		IF @ex2 >= 1
		BEGIN
			ALTER TABLE NC_CA_POPUP ALTER COLUMN WC_CODE NVARCHAR(30)
		END
	END 
	
	SET @ex = dbo.tableExists('NC_CA_POPUP');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_CA_POPUP (
			NC_CA_POPUP_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
			NC_LETTER NVARCHAR(2) NOT NULL,
			NC_LETTER_ORD NUMERIC(10, 0),
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			NCSN NUMERIC(10, 0) NOT NULL,
			CA_REQ NVARCHAR(1) NOT NULL,
			CA_STATUS NVARCHAR(3),
			CANUMBER NVARCHAR(19),
			EFFECTIVITY NVARCHAR(12),
			MFG_PURCH NVARCHAR(8),
			MFG_PURCH_DATE DATETIME,
			QA_SUPVR NVARCHAR(8),
			QA_SUPVR_DATE DATETIME,
			RESP_DEPT NVARCHAR(10),
			RESP_FOR_IMPL NVARCHAR(30),
			WC_CODE NVARCHAR(30),
			R_STATUS NVARCHAR(1) NOT NULL,
			CONSTRAINT NC_CA_POPUP_PK PRIMARY KEY (NC_CA_POPUP_PK)
		);
	END;

	
	SET @ex = dbo.indexExists('NC_CA_POPUP', 'NC_CA_POPUP001');
	IF @ex < 1
	BEGIN
	    CREATE  INDEX NC_CA_POPUP001 ON NC_CA_POPUP (NCSN, NC_LETTER, BUSINESS_UNIT);
	END;
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
