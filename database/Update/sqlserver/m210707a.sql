/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/07/2021
   versions: 10.0.0.16
      issue: TWJ-2751
       desc: Update Q_JOIN record for G_VENDOR_REPORT_SETUP table.
 New Fields: 
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210707a'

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
	
	select @cnt = count(1) from q_join where join_table = 'G_VENDOR_REPORT_SETUP' and q_type = 'SM' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('G_VENDOR_REPORT_SETUP', 'SM', 'LEFT JOIN G_VENDOR_REPORT_SETUP ON G_VENDOR_SITES.V_NUMBER = G_VENDOR_REPORT_SETUP.SUPPLIER AND G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE AND G_VENDOR_SITES.BUSINESS_UNIT = G_VENDOR_REPORT_SETUP.BUSINESS_UNIT ', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN G_VENDOR_REPORT_SETUP ON G_VENDOR_SITES.V_NUMBER = G_VENDOR_REPORT_SETUP.SUPPLIER AND G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE AND G_VENDOR_SITES.BUSINESS_UNIT = G_VENDOR_REPORT_SETUP.BUSINESS_UNIT ' 
		WHERE join_table = 'G_VENDOR_REPORT_SETUP' and q_type = 'SM' and join_level = 1;
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go