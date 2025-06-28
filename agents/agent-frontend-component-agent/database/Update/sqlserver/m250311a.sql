/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Nikita Patel
   date: 03/11/2025
   versions: 10.19
   issue: 2320237
   desc: INSERT FOR G_VENDOR_SURVEY IN Q_JOIN
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm250311a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

    select @cnt = count(1) from q_join where join_table = 'G_VENDOR_SURVEY' and q_type = 'SM' and join_level = 1;
	if @cnt < 1
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('G_VENDOR_SURVEY', 'SM', 'LEFT JOIN G_VENDOR_SURVEY ON G_VENDOR_SITES.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER AND G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE AND G_VENDOR_SITES.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT ', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN G_VENDOR_SURVEY ON G_VENDOR_SITES.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER AND G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE AND G_VENDOR_SITES.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT ' 
		WHERE join_table = 'G_VENDOR_SURVEY' and q_type = 'SM' and join_level = 1;
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
