/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/01/2021
   versions: 10.0.0.16
      issue: TWJ-2758
       desc: Removing "Part Number Certified" from Supplier Master's Fast Find and updating Join SQL of that field in Q_JOIN table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210701b'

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


    DELETE FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'SM' AND Q_FIELD_ID = 340 AND Q_ORDER = 9;

    UPDATE Q_JOIN SET JOIN_TEXT = 'JOIN SR_PN_CERT ON G_VENDOR.V_NUMBER = SR_PN_CERT.SUPPLIER_NUMBER AND G_VENDOR_SITES.SITE_CODE = SR_PN_CERT.SITE_CODE AND SR_PN_CERT.BUSINESS_UNIT IN ( :buList )' WHERE Q_TYPE = 'SM' AND JOIN_TABLE = 'SR_PN_CERT';


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go