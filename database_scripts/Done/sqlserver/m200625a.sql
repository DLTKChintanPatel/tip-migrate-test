/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/18/2020
   versions: WEB
      issue: TWJ-10
       desc: Add new columns in G_DASHBOARD_CONFIG_WEB entity
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200625a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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

	set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'TREND_HIGH');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD TREND_HIGH NUMERIC(14,4);
	end;

	set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'TREND_LOW');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD TREND_LOW NUMERIC(14,4);
	end;

	set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'POINTS_TO_PLOT');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD POINTS_TO_PLOT NUMERIC(10,0) NOT NULL DEFAULT (100);
	end;

	set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'POINTS_TO_SAVE');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD POINTS_TO_SAVE NUMERIC(10,0) NOT NULL DEFAULT (9999);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go