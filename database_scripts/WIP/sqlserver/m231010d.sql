/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Db Updater Mismatch fixes.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231010d'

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

	-- G_PROJECT
  	set @cnt = dbo.columnExists('G_PROJECT', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_PROJECT' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE G_PROJECT ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	-- G_REPAIR_ORDERS
  	set @cnt = dbo.columnExists('G_REPAIR_ORDERS', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_REPAIR_ORDERS' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE G_REPAIR_ORDERS ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	-- G_ROUTE_CODE
  	set @cnt = dbo.columnExists('G_ROUTE_CODE', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_ROUTE_CODE' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE G_ROUTE_CODE ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	set @cnt = dbo.columnExists('G_ROUTE_CODE', 'SUPERSEDE_PREV');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_ROUTE_CODE' and column_name = 'SUPERSEDE_PREV' and column_default is not null))
		begin
			ALTER TABLE G_ROUTE_CODE ADD DEFAULT ('F') FOR SUPERSEDE_PREV;
		end;
	end;

	set @cnt = dbo.columnExists('G_ROUTE_CODE', 'ROUTE_TYPE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_ROUTE_CODE' and column_name = 'ROUTE_TYPE' and column_default is not null))
		begin
			ALTER TABLE G_ROUTE_CODE ADD DEFAULT ('S') FOR ROUTE_TYPE;
		end;
	end;

	set @cnt = dbo.columnExists('G_ROUTE_CODE', 'ROUTE_NUMBER');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_ROUTE_CODE' and column_name = 'ROUTE_NUMBER' and column_default is not null))
		begin
			ALTER TABLE G_ROUTE_CODE ADD DEFAULT (1) FOR ROUTE_NUMBER;
		end;
	end;

	set @cnt = dbo.columnExists('G_ROUTE_CODE', 'ROUTING_SEQUENCE_ID');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_ROUTE_CODE' and column_name = 'ROUTING_SEQUENCE_ID' and column_default is not null))
		begin
			ALTER TABLE G_ROUTE_CODE ADD DEFAULT (0) FOR ROUTING_SEQUENCE_ID;
		end;
	end;

	-- TCM_SETUP
	set @cnt = dbo.columnExists('TCM_SETUP', 'DEFAULT_TOTAL_QTY_TO_ALLOCATE');
	if @cnt > 0
	begin
		ALTER TABLE TCM_SETUP ALTER COLUMN DEFAULT_TOTAL_QTY_TO_ALLOCATE nvarchar(1) NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go