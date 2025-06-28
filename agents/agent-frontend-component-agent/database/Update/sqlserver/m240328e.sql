/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 03/28/2024
   versions: 10.19
      issue: 2069420
       desc: Setting default value and NOT NULL to following columns of STG_ROUTE_CODE
       			OP_CONTROL_INSPECTION
       			OP_CONTROL_MANUFACTURING
       			OP_CONTROL_OSP
       			STEP_ORDER_SUB
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240328e'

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
	
	set @cnt = dbo.columnExists('STG_ROUTE_CODE', 'OP_CONTROL_INSPECTION');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_ROUTE_CODE' and column_name = 'OP_CONTROL_INSPECTION' and column_default is not null)
		begin
			ALTER TABLE STG_ROUTE_CODE ADD DEFAULT ('F') FOR OP_CONTROL_INSPECTION;
		end;
		UPDATE STG_ROUTE_CODE SET OP_CONTROL_INSPECTION = 'F' WHERE OP_CONTROL_INSPECTION IS NULL;
		ALTER TABLE STG_ROUTE_CODE ALTER COLUMN OP_CONTROL_INSPECTION nvarchar(1) NOT NULL;
	end;

	set @cnt = dbo.columnExists('STG_ROUTE_CODE', 'OP_CONTROL_MANUFACTURING');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_ROUTE_CODE' and column_name = 'OP_CONTROL_MANUFACTURING' and column_default is not null)
		begin
			ALTER TABLE STG_ROUTE_CODE ADD DEFAULT ('F') FOR OP_CONTROL_MANUFACTURING;
		end;
		UPDATE STG_ROUTE_CODE SET OP_CONTROL_MANUFACTURING = 'F' WHERE OP_CONTROL_MANUFACTURING IS NULL;
		ALTER TABLE STG_ROUTE_CODE ALTER COLUMN OP_CONTROL_MANUFACTURING nvarchar(1) NOT NULL;
	end;

	set @cnt = dbo.columnExists('STG_ROUTE_CODE', 'OP_CONTROL_OSP');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_ROUTE_CODE' and column_name = 'OP_CONTROL_OSP' and column_default is not null)
		begin
			ALTER TABLE STG_ROUTE_CODE ADD DEFAULT ('F') FOR OP_CONTROL_OSP;
		end;
		UPDATE STG_ROUTE_CODE SET OP_CONTROL_OSP = 'F' WHERE OP_CONTROL_OSP IS NULL;
		ALTER TABLE STG_ROUTE_CODE ALTER COLUMN OP_CONTROL_OSP nvarchar(1) NOT NULL;
	end;

	set @cnt = dbo.columnExists('STG_ROUTE_CODE', 'STEP_ORDER_SUB');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_ROUTE_CODE' and column_name = 'STEP_ORDER_SUB' and column_default is not null)
		begin
			ALTER TABLE STG_ROUTE_CODE ADD DEFAULT (1) FOR STEP_ORDER_SUB;
		end;
		UPDATE STG_ROUTE_CODE SET STEP_ORDER_SUB = 1 WHERE STEP_ORDER_SUB IS NULL;
		ALTER TABLE STG_ROUTE_CODE ALTER COLUMN STEP_ORDER_SUB numeric(10, 0) NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
End
GO