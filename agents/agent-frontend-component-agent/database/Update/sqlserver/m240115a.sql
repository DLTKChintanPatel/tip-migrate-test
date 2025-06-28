/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/15/2024
   versions: 10.18
      issue: 1932116
       desc: Insert default defect code 0 for the existing business units that do not have default defect code in G_DEFECT_CODES table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm240115a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
		INSERT INTO G_DEFECT_CODES (APPLIES_TO_CH, APPLIES_TO_FRACAS, APPLIES_TO_IP, APPLIES_TO_MTBF_REPORTING, APPLIES_TO_NC, APPLIES_TO_SN,
		  APPLIES_TO_SPR, ASSEMBLY, BUSINESS_UNIT, COMPONENT_DEFECT, DATE_REVISED, DEF_LONG_DESC,
		  DEFECT_CODE, EXCLUDE_FROM_DPM, FORCE_COMP_DETAILS, FORCE_FAIL_CHAIN, FORCE_NC_CREATION, 
		  OPER_ERROR_DEFECT, R_STATUS, REVISED_BY, USE_FOR_EXCESSIVE_DELIDDING, USE_FOR_EXCESSIVE_REWORK)
		SELECT 'F' AS APPLIES_TO_CH, 'F' AS APPLIES_TO_FRACAS, 'F' AS APPLIES_TO_IP, 
		'F' AS APPLIES_TO_MTBF_REPORTING, 'F' AS APPLIES_TO_NC, 'T' AS APPLIES_TO_SN,
		'F' AS APPLIES_TO_SPR, 'F' AS ASSEMBLY,
		 BU.BUSINESS_UNIT, 'F' AS COMPONENT_DEFECT,
		GetDate() AS DATE_REVISED, 'NO DEFECT' AS DEF_LONG_DESC, '0' AS DEFECT_CODE,
		'F' AS EXCLUDE_FROM_DPM, 'F' AS FORCE_COMP_DETAILS, 'F' AS FORCE_FAIL_CHAIN,
		'F' AS FORCE_NC_CREATION, 'F' AS OPER_ERROR_DEFECT,
		'A' AS R_STATUS, 'system' AS REVISED_BY,
		'F' AS USE_FOR_EXCESSIVE_DELIDDING, 'F' AS USE_FOR_EXCESSIVE_REWORK
		FROM G_BUSINESS_UNIT BU 
		WHERE BU.R_STATUS = 'A'
		AND NOT EXISTS (SELECT 1 FROM G_DEFECT_CODES GD WHERE GD.DEFECT_CODE = '0' AND GD.BUSINESS_UNIT = BU.BUSINESS_UNIT);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
