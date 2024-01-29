/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/26/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index for tables, SN_BOM_UPPER, SR_COMMODITY_STATUS, SR_COMMODITY_STATUS_AUDIT
*/

DECLARE @filename varchar(10)
select @filename = 'm211126d'
DECLARE @res int

DECLARE @ex int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	--SN_BOM_UPPER
	SET @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER005');
	IF @ex < 1
	BEGIN
		CREATE INDEX SN_BOM_UPPER005 ON SN_BOM_UPPER (BOM_REVISION, BUSINESS_UNIT, R_STATUS);
	END;
	SET @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER006');
	IF @ex < 1
	BEGIN
		CREATE INDEX SN_BOM_UPPER006 ON SN_BOM_UPPER (BUSINESS_UNIT, ULSN);
	END;
	SET @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER007');
	IF @ex < 1
	BEGIN
		CREATE INDEX SN_BOM_UPPER007 ON SN_BOM_UPPER (BUSINESS_UNIT, UL_PART_NUMBER, R_STATUS, WORK_ORDER, UL_PART_REV);
	END;
	SET @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER008');
	IF @ex < 1
	BEGIN
		CREATE INDEX SN_BOM_UPPER008 ON SN_BOM_UPPER (BUSINESS_UNIT, UL_PART_NUMBER, UL_PART_REV);
	END;
	SET @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER009');
	IF @ex < 1
	BEGIN
		CREATE INDEX SN_BOM_UPPER009 ON SN_BOM_UPPER (BUSINESS_UNIT, R_STATUS, UL_PART_NUMBER);
	END;
	SET @ex = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER010');
	IF @ex < 1
	BEGIN
		CREATE INDEX SN_BOM_UPPER010 ON SN_BOM_UPPER (BUSINESS_UNIT, WORK_ORDER);
	END;
	
	--SR_COMMODITY_STATUS
	SET @ex = dbo.indexExists('SR_COMMODITY_STATUS', 'SR_COMMODITY_STATUS003');
	IF @ex < 1
	BEGIN
		CREATE INDEX SR_COMMODITY_STATUS003 ON SR_COMMODITY_STATUS (BUSINESS_UNIT, COMM_REF_NUM);
	END;
	SET @ex = dbo.indexExists('SR_COMMODITY_STATUS', 'SR_COMMODITY_STATUS004');
	IF @ex < 1
	BEGIN
		CREATE INDEX SR_COMMODITY_STATUS004 ON SR_COMMODITY_STATUS (BUSINESS_UNIT, SITE_CODE, SUPPLIER_NUMBER);
	END;
	SET @ex = dbo.indexExists('SR_COMMODITY_STATUS', 'SR_COMMODITY_STATUS005');
	IF @ex < 1
	BEGIN
		CREATE INDEX SR_COMMODITY_STATUS005 ON SR_COMMODITY_STATUS (BUSINESS_UNIT, SUPPLIER_STATUS);
	END;
	SET @ex = dbo.indexExists('SR_COMMODITY_STATUS', 'SR_COMMODITY_STATUS006');
	IF @ex < 1
	BEGIN
		CREATE INDEX SR_COMMODITY_STATUS006 ON SR_COMMODITY_STATUS (BUSINESS_UNIT, SUPPLIER_NUMBER);
	END;
	
	--SR_COMMODITY_STATUS_AUDIT
	SET @ex = dbo.indexExists('SR_COMMODITY_STATUS_AUDIT', 'SR_COMMODITY_STATUS_AUDIT02');
	IF @ex < 1
	BEGIN
		CREATE INDEX SR_COMMODITY_STATUS_AUDIT02 ON SR_COMMODITY_STATUS_AUDIT (SR_COMMODITY_STATUS_AUDIT_PK, UPDATE_TYPE);
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go