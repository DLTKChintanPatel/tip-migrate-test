/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column X_LABEL and Y_LABEL of G_DASHBOARD_CHART table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231010k'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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

    set @cnt = dbo.columnExists('G_DASHBOARD_CHART', 'X_LABEL');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_DASHBOARD_CHART' and column_name = 'X_LABEL' and column_default is not null)
		begin
			ALTER TABLE G_DASHBOARD_CHART ADD DEFAULT ('Time') FOR X_LABEL;
		end;
	end;

    set @cnt = dbo.columnExists('G_DASHBOARD_CHART', 'Y_LABEL');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_DASHBOARD_CHART' and column_name = 'Y_LABEL' and column_default is not null)
		begin
			ALTER TABLE G_DASHBOARD_CHART ADD DEFAULT ('Value') FOR Y_LABEL;
		end;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go