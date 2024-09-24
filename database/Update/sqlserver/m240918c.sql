/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/18/2024
   versions: 10.19
      issue: 2222448
       desc: Create the following tables if not exist
	   		- NC_CLS_POPUP
			- NC_GENERIC_POP8
			- NC_PD_POPUP
*/

DECLARE @filename varchar(10);
DECLARE @res int
DECLARE @ex int

SELECT @filename = 'm240918c';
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
	
	-- NC_CLS_POPUP
	SET @ex = dbo.tableExists('NC_CLS_POPUP');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_CLS_POPUP (
			NCSN 			numeric(10,0) NOT NULL,
			NC_LETTER 		nvarchar(2) NOT NULL,
			LINE_NUMBER 	numeric(10,0) NOT NULL,
			QTY 			nvarchar(5) NULL,
			CLOSEOUT 		nvarchar(1) NOT NULL,
			MFG 			nvarchar(20) NULL,
			MFG_DATE 		datetime NULL,
			INSP 			nvarchar(21) NULL,
			INSP_DATE 		datetime NULL,
			RESUB_REV_REQ 	nvarchar(8) NULL,
			L_I_C_DATE 		datetime NULL,
			R_STATUS 		nvarchar(1) NOT NULL,
			LINE_ITEM_CMPLT nvarchar(8) NULL,
			PARTS_BY_MRB 	nvarchar(20) NULL,
			PBM_DATE 		datetime NULL,
			PHYSICAL_QTY 	numeric(14,4) NULL,
			CLOSE_COMMENTS 	nvarchar(255) NULL,
			SERIALIZED 		nvarchar(1) NOT NULL,
			RELOAD_TABLES 	nvarchar(1) NOT NULL,
			NC_LETTER_ORD 	numeric(10,0) NULL,
			ENG_RELEASE 	nvarchar(15) NULL,
			BUSINESS_UNIT 	nvarchar(3) NOT NULL,
			NC_CLS_POPUP_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
			CONSTRAINT NC_CLS_POPUP_PK PRIMARY KEY (NC_CLS_POPUP_PK)
		);
	END;

	
	SET @ex = dbo.indexExists('NC_CLS_POPUP', 'NC_CLS_POPUP001');
	IF @ex < 1
	BEGIN
	    CREATE UNIQUE NONCLUSTERED INDEX NC_CLS_POPUP001 ON NC_CLS_POPUP (NCSN ASC, NC_LETTER ASC, LINE_NUMBER ASC, BUSINESS_UNIT ASC);
	END;

		
    -- NC_GENERIC_POP8
	SET @ex = dbo.tableExists('NC_GENERIC_POP8');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_GENERIC_POP8 (
			NCSN 				numeric(10,0) NOT NULL,
			NC_LETTER 			nvarchar(2) NOT NULL,
			NC_LETTER_ORD 		numeric(10,0) NULL,
			INSPECTION_TYPE 	nvarchar(4) NULL,
			ESCAPE_TYPE 		nvarchar(3) NULL,
			RESP_FOR_DEFECT 	nvarchar(6) NULL,
			RESP_FOR_ESCAPE 	nvarchar(6) NULL,
			PRODUCTION_ORDER 	nvarchar(20) NULL,
			COM_OR_MIL 			nvarchar(3) NULL,
			WORK_CENTER_RESP 	nvarchar(30) NULL,
			EFFECTIVITY 		nvarchar(6) NULL,
			SHOP_RESP 			nvarchar(1) NULL,
			REWORK_REQ 			nvarchar(1) NULL,
			PICKUP_NBR 			nvarchar(7) NULL,
			ELCTRCL_ELCTRNC 	nvarchar(10) NULL,
			OPTIONAL1 			nvarchar(20) NULL,
			OPTIONAL2 			nvarchar(20) NULL,
			BUSINESS_UNIT 		nvarchar(3) NOT NULL,
			RESPONSIBLE_QC 		numeric(6,0) NULL,
			NC_BAR_CODE 		numeric(5,0) NULL,
			OBSERVATION_CODE 	nvarchar(5) NULL,
			NC_GENERIC_POP8_PK 	numeric(10,0) IDENTITY(1,1) NOT NULL,
			CONSTRAINT NC_GENERIC_POP8_PK PRIMARY KEY (NC_GENERIC_POP8_PK)
		);
	END;

	SET @ex = dbo.indexExists('NC_GENERIC_POP8', 'NCGENERICPOP8001');
	IF @ex < 1
	BEGIN
	    CREATE UNIQUE NONCLUSTERED INDEX NCGENERICPOP8001 ON NC_GENERIC_POP8 (NCSN ASC, NC_LETTER ASC, BUSINESS_UNIT ASC);
	END;


	-- NC_PD_POPUP
	SET @ex = dbo.tableExists('NC_PD_POPUP');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_PD_POPUP (
			NCSN 			numeric(10,0) NOT NULL,
			NC_LETTER 		nvarchar(2) NOT NULL,
			ITEM_QTY 		nvarchar(5) NULL,
			DISPOSITION1 	nvarchar(26) NULL,
			DISPOSITION2 	nvarchar(26) NULL,
			LOCATION 		nvarchar(13) NULL,
			CHARGE 			nvarchar(10) NULL,
			CREDIT_PO		nvarchar(10) NULL,
			BUYERS_MEMO 	nvarchar(16) NULL,
			BUYERS_AUTH 	nvarchar(24) NULL,
			BUYERS_DATE 	datetime NULL,
			SUPLR_ADDRESS1 	nvarchar(27) NULL,
			SUPLR_ADDRESS2 	nvarchar(27) NULL,
			SUPLR_ADDRESS3 	nvarchar(27) NULL,
			SUPLR_ADDRESS4 	nvarchar(27) NULL,
			CONTACT 		nvarchar(23) NULL,
			RETURN_NUMBER 	nvarchar(23) NULL,
			R_STATUS 		nvarchar(1) NOT NULL,
			LINE_NUMBER 	numeric(10,0) NOT NULL,
			NC_LETTER_ORD 	numeric(10,0) NULL,
			BUSINESS_UNIT 	nvarchar(3) NOT NULL,
			NC_PD_POPUP_PK 	numeric(10,0) IDENTITY(1,1) NOT NULL,
			CONSTRAINT NC_PD_POPUP_PK PRIMARY KEY (NC_PD_POPUP_PK)
		);
	END;

	SET @ex = dbo.indexExists('NC_PD_POPUP', 'NC_PD_POPUP001');
	IF @ex < 1
	BEGIN
	    CREATE UNIQUE NONCLUSTERED INDEX NC_PD_POPUP001 ON NC_PD_POPUP (NCSN ASC, NC_LETTER ASC, LINE_NUMBER ASC, BUSINESS_UNIT ASC);
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
