/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 05/28/2025
    versions: 10.19.3
    issue: 2395805
    desc: Update  Attachment Name and Part Assert Number in DM Where Used table for SFE traceability records
*/

DECLARE @filename VARCHAR(10)
DECLARE @res INT
DECLARE @ex INT
SELECT @filename = 'm250528a'
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.3';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename 
    RETURN
END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

  BEGIN	
	update DM_WHERE_USED  set ATTACH_BAR_NAME = 'Lower Level Comments', PART_ASSET_NUM = sll.LL_PART_NUMBER
    from DM_WHERE_USED dwu
    inner join SN_LOWER_LEVEL sll on sll.ATTACHMENT_GRP = dwu.ATTACHMENT_GRP and sll.BUSINESS_UNIT = dwu.BUSINESS_UNIT 
    inner join (select max(UL_REV) as maxRev, BUSINESS_UNIT, LL_ULSN from SN_LOWER_LEVEL sll2 group by  BUSINESS_UNIT, LL_ULSN)
    latest on latest.maxRev = sll.UL_REV and latest.BUSINESS_UNIT = sll.BUSINESS_UNIT and latest.LL_ULSN = sll.LL_ULSN 
    where  dwu.MODULE_CODE = 'SN' and dwu.ATTACH_BAR_NAME is null;
  END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
END
go