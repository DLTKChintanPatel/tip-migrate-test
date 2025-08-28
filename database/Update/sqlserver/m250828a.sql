/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 08/28/2025
   versions: 10.19.6
   issue: 2467437
   desc: Create NC_GENERIC_POP4 table and insert NC GENERIC POPUP (4) data in G_DLL_FORMS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm250828a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.6';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	-- NC_GENERIC_POP4
	SET @ex = dbo.tableExists('NC_GENERIC_POP4');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_GENERIC_POP4 (
			NCSN 			    numeric(10,0) NULL,
			NC_LETTER 		    nvarchar(2) NULL,
			WRNTY_DSCRPNCY 	    nvarchar(1) NULL,
			DR_NUMBER 		    nvarchar(20) NULL,
			SERVICE_LIFE_DAYS 	numeric(10,0) NULL,
			JPO_POC 		    nvarchar(30) NULL,
			PKUP_CONTACT_NAME 	nvarchar(25) NULL,
			PKUP_PHONE 		    nvarchar(25) NULL,
			PKUP_ADDRESS1 	    nvarchar(25) NULL,
			PKUP_ADDRESS2 	    nvarchar(25) NULL,
			PKUP_ADDRESS3 	    nvarchar(25) NULL,
			PKUP_CITY 		    nvarchar(25) NULL,
			PKUP_STATE 		    nvarchar(2) NULL,
			PKUP_COUNTRY 	    nvarchar(30) NULL,
			PKUP_POSTALCODE 	nvarchar(10) NULL,
			SHIP_CONTACT_NAME 	nvarchar(25) NULL,
			SHIP_PHONE 		    nvarchar(25) NULL,
			SHIP_ADDRESS1 	    nvarchar(25) NULL,
			SHIP_ADDRESS2 	    nvarchar(25) NULL,
			SHIP_ADDRESS3 	    nvarchar(25) NULL,
			SHIP_CITY 		    nvarchar(25) NULL,
			SHIP_STATE 		    nvarchar(2) NULL,
			SHIP_COUNTRY 	    nvarchar(30) NULL,
			SHIP_POSTALCODE 	nvarchar(10) NULL,
			NC_LETTER_ORD 	    numeric(10,0) NULL,
			BUSINESS_UNIT 	    nvarchar(3) NOT NULL,
			NC_GENERIC_POP4_PK 	numeric(10,0) IDENTITY(1,1) NOT NULL,
			CONSTRAINT NC_GENERIC_POP4_PK PRIMARY KEY (NC_GENERIC_POP4_PK)
		);
	END;

	SET @ex = dbo.indexExists('NC_GENERIC_POP4', 'NCGENERICPOP4001');
	IF @ex < 1
	BEGIN
	    CREATE UNIQUE NONCLUSTERED INDEX NCGENERICPOP4001 ON NC_GENERIC_POP4 (NCSN ASC, NC_LETTER ASC, BUSINESS_UNIT ASC);
	END;

	-- Insert G_DLL_FORMS data for NC_GENERIC_POP4
	INSERT INTO G_DLL_FORMS (DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID,
	  FORM_DESC, R_STATUS, WHO_MODIFIED, DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS,
	  APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, APPLIES_TO_PUR, 
	  APPLIES_TO_FLW, BUSINESS_UNIT, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES)
	SELECT '44' AS DLL_FORM_SN, 'Q' AS DLL_TYPE, 'ncpopup.dll' AS DLL_NAME, 
	'NC' AS MODULE, 'WPD' AS FORM_TYPE, '30' AS FORM_ID,
	'NC Generic Popup(4)' AS FORM_DESC, 'A' AS R_STATUS,
	'system' AS WHO_MODIFIED, GetDate() AS DATE_MODIFIED,
	'F' AS APPLIES_TO_IDN, 'F' AS APPLIES_TO_DIS, 'T' AS APPLIES_TO_WCA,
	'T' AS APPLIES_TO_WPD, 'T' AS APPLIES_TO_WD, 'T' AS APPLIES_TO_WCL,
	'F' AS APPLIES_TO_PUR, 'F' AS APPLIES_TO_FLW, BU.BUSINESS_UNIT,
	'F' AS APPLIES_TO_EVAL, 'F' AS APPLIES_TO_COMP,
	'F' AS ALLOW_NESTED_CODES
	FROM G_BUSINESS_UNIT BU 
	WHERE BU.R_STATUS = 'A'
	AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMS GD WHERE GD.DLL_FORM_SN = 44 AND GD.BUSINESS_UNIT = BU.BUSINESS_UNIT);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go