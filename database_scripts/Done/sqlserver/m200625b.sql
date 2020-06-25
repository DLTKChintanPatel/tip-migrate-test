/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/18/2020
   versions: WEB
      issue: TWJ-10
       desc: Add new columns in G_DASHBOARD_CHART entity
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200625b'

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

	set @ex = dbo.columnExists('G_DASHBOARD_CHART', 'POINTS_TO_PLOT');
	if @ex < 1
	begin
		ALTER TABLE G_DASHBOARD_CHART ADD POINTS_TO_PLOT NUMERIC(10,0);

	end;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200625b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE G_DASHBOARD_CHART 
			SET G_DASHBOARD_CHART.POINTS_TO_PLOT = (SELECT GDCW.POINTS_TO_PLOT FROM G_DASHBOARD_CONFIG_WEB GDCW WHERE GDCW.ITEM_ID = G_DASHBOARD_CHART.QUERY_ID )
			WHERE G_DASHBOARD_CHART.POINTS_TO_PLOT IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
