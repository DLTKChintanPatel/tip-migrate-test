/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: TIP Engineering - Nikita P
       date: 09/27/2024
   versions: 10.19
      issue: Audit Management Pagination Implementation
       desc: Add indexes to improve query performance for Audit Management > Audit List screen.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm240927b';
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

	SET @ex = dbo.indexExists('AM_RECORD', 'IDX_AM_RECORD_AMSN_BUSINESS_UNIT_AUDIT_STATUS');
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_AM_RECORD_AMSN_BUSINESS_UNIT_AUDIT_STATUS
			ON AM_RECORD(AMSN, BUSINESS_UNIT, AUDIT_STATUS, R_STATUS);
		END;
		
	SET @ex = dbo.indexExists('AM_RECORD', 'IDX_AM_RECORD_SUPPLIER_SITE_CODE');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_AM_RECORD_SUPPLIER_SITE_CODE
			ON AM_RECORD(SUPPLIER, SITE_CODE);
		END;
		
	SET @ex = dbo.indexExists('AM_RECORD', 'IDX_AM_RECORD_ASSIGNED_TO');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_AM_RECORD_ASSIGNED_TO
			ON AM_RECORD(ASSIGNED_TO, AUDIT_PERFORMED_BY, TO_BE_AUDITED, INSP_BY);
		END;	
	
	SET @ex = dbo.indexExists('AC_EXPORT_LICENSE', 'IDX_AC_EXPORT_LICENSE_BUSINESS_UNIT_ELSN_R_STATUS');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_AC_EXPORT_LICENSE_BUSINESS_UNIT_ELSN_R_STATUS
			ON AC_EXPORT_LICENSE(BUSINESS_UNIT, ELSN, R_STATUS, IS_LICENSE_DELETED, EXPORT_DATE_VALID);
		END;
		
	SET @ex = dbo.indexExists('AC_EXPORT_LICENSE_DETAIL', 'IDX_AC_EXPORT_LICENSE_DETAIL_PART_NUMBER_COUNTRY_CODE');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_AC_EXPORT_LICENSE_DETAIL_PART_NUMBER_COUNTRY_CODE
			ON AC_EXPORT_LICENSE_DETAIL(PART_NUMBER, COUNTRY_CODE);
		END;

	SET @ex = dbo.indexExists('G_ITEM_MASTER', 'IDX_G_ITEM_MASTER_PART_NUMBER_COUNTRY_PROPRIETARY');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_G_ITEM_MASTER_PART_NUMBER_COUNTRY_PROPRIETARY
			ON G_ITEM_MASTER(PART_NUMBER, BUSINESS_UNIT, COUNTRY_CODE, PROPRIETARY);
		END;
		
	SET @ex = dbo.indexExists('G_ITEM_MASTER', 'IDX_G_ITEM_MASTER_PROPRIETARY');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_G_ITEM_MASTER_PROPRIETARY
			ON G_ITEM_MASTER(PROPRIETARY);
		END;
		
	SET @ex = dbo.indexExists('AC_ID_SECGRP_REL', 'IDX_AC_ID_SECGRP_REL_LOGINID_SECURITY_GROUP');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_AC_ID_SECGRP_REL_LOGINID_SECURITY_GROUP
			ON AC_ID_SECGRP_REL(LOGINID, SECURITY_GROUP);
		END;
		
	SET @ex = dbo.indexExists('G_BUSINESS_UNIT', 'IDX_G_BUSINESS_UNIT');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_G_BUSINESS_UNIT
			ON G_BUSINESS_UNIT(BUSINESS_UNIT);
		END;
		
	SET @ex = dbo.indexExists('G_VENDOR', 'IDX_G_VENDOR_V_NUMBER');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_G_VENDOR_V_NUMBER
			ON G_VENDOR(V_NUMBER);
		END;
		
	SET @ex = dbo.indexExists('G_CUSTOMER', 'IDX_G_CUSTOMER_CUSTOMER_NUMBER');	
	IF @ex < 1
		BEGIN
			CREATE INDEX IDX_G_CUSTOMER_CUSTOMER_NUMBER
			ON G_CUSTOMER(CUSTOMER_NUMBER);
		END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
