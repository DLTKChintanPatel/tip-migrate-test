/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Riley
   date: 10/07/2020
   versions: 10.0.0.15
   issue: 42012
   desc: Cleaning up data for G_VENDOR s that were updated via vendor status but v_status and supplier_status was not updated
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201007b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
		
	Update G_VENDOR SET G_VENDOR.SUPPLIER_STATUS = 
		(SELECT 
		CASE 
			WHEN SUPPLIER_STATUS is null THEN 'U'
			ELSE SUPPLIER_STATUS
		END AS SUPPLIER_STATUS
		FROM SR_STAT_CHANGE ssc 
		WHERE ssc.C_DATETIME = 
			( SELECT TOP 1 MAX(dssc.C_DATETIME ) 
			FROM SR_STAT_CHANGE dssc 
			WHERE ssc.V_NUMBER = dssc.V_NUMBER 
			AND ssc.BUSINESS_UNIT = dssc.BUSINESS_UNIT GROUP BY dssc.V_NUMBER, dssc.BUSINESS_UNIT )
		AND ssc.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT
		AND ssc.V_NUMBER = G_VENDOR.V_NUMBER )
	, G_VENDOR.V_STATUS = 
		(SELECT 
		CASE 
			WHEN NEW_STATUS is null THEN 'U'
			ELSE NEW_STATUS
		END AS NEW_STATUS
		FROM SR_STAT_CHANGE ssc 
		WHERE ssc.C_DATETIME = 
			( SELECT TOP 1 MAX(dssc.C_DATETIME ) 
			FROM SR_STAT_CHANGE dssc 
			WHERE ssc.V_NUMBER = dssc.V_NUMBER 
			AND ssc.BUSINESS_UNIT = dssc.BUSINESS_UNIT GROUP BY dssc.V_NUMBER, dssc.BUSINESS_UNIT )
		AND ssc.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT
		AND ssc.V_NUMBER = G_VENDOR.V_NUMBER )
	WHERE G_VENDOR.BUSINESS_UNIT IN (
		SELECT bu.BUSINESS_UNIT FROM G_BUSINESS_UNIT bu
		WHERE bu.ACTIVATE_SUPPLIER_BY_SITE_CODE = 'F'
		AND bu.BUSINESS_UNIT_REV = (
			SELECT MAX(sbu.BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT sbu
			WHERE sbu.BUSINESS_UNIT = bu.BUSINESS_UNIT ))
	AND EXISTS(
		SELECT wssc.V_NUMBER FROM SR_STAT_CHANGE wssc 
		WHERE wssc.V_NUMBER = G_VENDOR.V_NUMBER
		AND wssc.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT);

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go