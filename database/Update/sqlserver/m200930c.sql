/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 09/30/2020
   versions: WEB
   issue: TWJ-1036
   desc: Add new fields in G_DASHBOARD_CHART and G_DASHBOARD_USER_WEB
   New Fields: CHART_ORDER, X_LABEL, Y_LABEL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200930c'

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
    
    set @ex = dbo.columnExists('G_DASHBOARD_USER_WEB ', 'CHART_ORDER');
    if @ex < 1
    Begin
      ALTER TABLE G_DASHBOARD_USER_WEB ADD CHART_ORDER NUMERIC(10,0);
    End;

    set @ex = dbo.columnExists('G_DASHBOARD_CHART ', 'X_LABEL');
    if @ex < 1
    Begin
      ALTER TABLE G_DASHBOARD_CHART ADD X_LABEL NVARCHAR(80) DEFAULT 'Time' WITH VALUES;
    End;
	
    set @ex = dbo.columnExists('G_DASHBOARD_CHART ', 'Y_LABEL');
    if @ex < 1
    Begin
      ALTER TABLE G_DASHBOARD_CHART ADD Y_LABEL NVARCHAR(80) DEFAULT 'Value' WITH VALUES;
    End;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go