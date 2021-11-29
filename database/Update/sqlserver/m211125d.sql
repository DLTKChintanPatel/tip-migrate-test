/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add indexes on table G_AUTO_LEVEL, G_BUSINESS_UNIT, G_CA_CODE
*/

DECLARE @filename varchar(10)
select @filename = 'm211125d'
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
	
    -- G_AUTO_LEVEL -- 
	
    SET @ex = dbo.indexExists('G_AUTO_LEVEL', 'G_AUTO_LEVEL002');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_AUTO_LEVEL002 ON G_AUTO_LEVEL (AUTO_LEVEL_ORDER, BUSINESS_UNIT);
	END;

    SET @ex = dbo.indexExists('G_AUTO_LEVEL', 'G_AUTO_LEVEL003');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_AUTO_LEVEL003 ON G_AUTO_LEVEL (AUTO_LEVEL_ORDER, SAMPLE_TYPE, BUSINESS_UNIT);
	END;

    SET @ex = dbo.indexExists('G_AUTO_LEVEL', 'G_AUTO_LEVEL004');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_AUTO_LEVEL004 ON G_AUTO_LEVEL (AUTO_LEVEL, AUTO_LEVEL_ORDER, SAMPLE_TYPE, TIP_DEFAULT, BUSINESS_UNIT);
	END;


    -- G_BUSINESS_UNIT -- 

    SET @ex = dbo.indexExists('G_BUSINESS_UNIT', 'G_BUSINESS_UNIT002');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_BUSINESS_UNIT002 ON G_BUSINESS_UNIT (PARENT_BU, R_STATUS);
	END;

    SET @ex = dbo.indexExists('G_BUSINESS_UNIT', 'G_BUSINESS_UNIT003');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_BUSINESS_UNIT003 ON G_BUSINESS_UNIT (BU_IS_MASTER_BU, R_STATUS);
	END;

    SET @ex = dbo.indexExists('G_BUSINESS_UNIT', 'G_BUSINESS_UNIT004');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_BUSINESS_UNIT004 ON G_BUSINESS_UNIT (PARENT_BU, BU_IS_MASTER_BU, R_STATUS);
	END;


    -- G_CA_CODE -- 

    SET @ex = dbo.indexExists('G_CA_CODE', 'G_CA_CODE002');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_CA_CODE002 ON G_CA_CODE (NC_TRACE, R_STATUS, BUSINESS_UNIT);
	END;

    SET @ex = dbo.indexExists('G_CA_CODE', 'G_CA_CODE003');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_CA_CODE003 ON G_CA_CODE (CA_TRACE, R_STATUS, BUSINESS_UNIT);
	END;

    SET @ex = dbo.indexExists('G_CA_CODE', 'G_CA_CODE004');
	IF @ex < 1
	BEGIN
		CREATE INDEX G_CA_CODE004 ON G_CA_CODE (CH_TRACE, R_STATUS, BUSINESS_UNIT);
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go