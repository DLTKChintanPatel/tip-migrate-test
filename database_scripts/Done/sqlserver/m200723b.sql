/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/23/2020
   versions: 10.0.0.14
      issue: TWJ-517
       desc: Add new column for notification template in G_DASHBOARD_CONFIG_WEB
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200723b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'HIGH_ALERT_NOTI_TEMPLATE_PK');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD HIGH_ALERT_NOTI_TEMPLATE_PK numeric(10,0);
	end;
	
	set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'LOW_ALERT_NOTI_TEMPLATE_PK');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD LOW_ALERT_NOTI_TEMPLATE_PK numeric(10,0);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go