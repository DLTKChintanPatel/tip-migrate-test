/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 19/12/2022
   versions: 10.0.0.17
      issue: TWJ-8761
       desc: Remove Work Order from SN_BOM_LOWER and SN_BOM_UPPER, which does not exist in G_WORK_ORDER table or Subset Work Order in SN_SETUP.
			 Mark all duplicate WORK_ORDER, BUSINESS_UNIT, UL_REV, UL_PART_NUMBER, UL_PART_REV combination inactive. Only keep the max ULSN records as active.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm221219a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	DELETE FROM SN_BOM_LOWER WHERE WORK_ORDER NOT IN (
		SELECT DISTINCT ss.SUBST_WORK_ORDER FROM SN_SETUP ss
		WHERE BUSINESS_UNIT = ss.BUSINESS_UNIT
		UNION ALL
		SELECT DISTINCT WORK_ORDER FROM G_WORK_ORDERS gwo
		WHERE BUSINESS_UNIT = gwo.BUSINESS_UNIT
	)
	
	DELETE FROM SN_BOM_UPPER WHERE WORK_ORDER NOT IN (
		SELECT DISTINCT ss.SUBST_WORK_ORDER as WORK_ORDER  FROM SN_SETUP ss
		WHERE BUSINESS_UNIT = ss.BUSINESS_UNIT
		UNION ALL
		SELECT DISTINCT WORK_ORDER FROM G_WORK_ORDERS gwo
		WHERE BUSINESS_UNIT = gwo.BUSINESS_UNIT
	)

	 UPDATE sbu
	 SET sbu.R_STATUS = 'I'
	 FROM SN_BOM_UPPER sbu 
	 WHERE sbu.R_STATUS = 'A' 
	 AND sbu.WORK_ORDER NOT IN (
		SELECT DISTINCT ss.SUBST_WORK_ORDER FROM SN_SETUP ss
		WHERE sbu.BUSINESS_UNIT = ss.BUSINESS_UNIT
	 )
	 AND CONCAT(ULSN, WORK_ORDER, BUSINESS_UNIT, UL_REV, UL_PART_NUMBER, UL_PART_REV) NOT IN (
		SELECT CONCAT(MAX(sbu2.ULSN), WORK_ORDER, BUSINESS_UNIT, UL_REV, UL_PART_NUMBER, UL_PART_REV) as con
		FROM SN_BOM_UPPER sbu2
		WHERE R_STATUS = 'A'
		GROUP BY WORK_ORDER, BUSINESS_UNIT, UL_REV, UL_PART_NUMBER, UL_PART_REV
	 )

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go