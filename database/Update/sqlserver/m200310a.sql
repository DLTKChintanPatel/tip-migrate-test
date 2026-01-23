/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Badri
       date: 03/10/2020
   versions: 10.0.0.11
      issue: 
       desc: Add revision to work orders
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200310a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

	set @ex = dbo.columnExists('G_WORK_ORDERS', 'WORK_ORDER_REVISION');
	if @ex < 1
	begin
		--ALTER TABLE G_WORK_ORDERS ADD WORK_ORDER_REVISION NUMERIC(10,0) DEFAULT 1;
		ALTER TABLE G_WORK_ORDERS ADD WORK_ORDER_REVISION NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'WORK_ORDER_REVISION');
	if @ex < 1
	begin
		--ALTER TABLE G_WORK_ORDERS_AUDIT ADD WORK_ORDER_REVISION NUMERIC(10,0) DEFAULT 1 NOT NULL;
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD WORK_ORDER_REVISION NUMERIC(10,0);
	end;	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200310a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
	DECLARE @useNewColumnNames bit = 0;
	IF COL_LENGTH('G_WORK_ORDERS', 'AUDIT_TRAIL_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

	IF @useNewColumnNames = 1
	BEGIN
		UPDATE G_WORK_ORDERS SET WORK_ORDER_REVISION = AUDIT_TRAIL_REVISION WHERE WORK_ORDER_REVISION IS NULL;
	END
	ELSE
	BEGIN
		EXEC('UPDATE G_WORK_ORDERS SET WORK_ORDER_REVISION = ROUTE_REV WHERE WORK_ORDER_REVISION IS NULL');
	END

	IF NOT EXISTS (SELECT * FROM sys.all_columns c
	JOIN sys.tables t ON t.object_id = c.object_id
    JOIN sys.default_constraints d ON c.default_object_id = d.object_id
    WHERE t.name = 'G_WORK_ORDERS' AND c.name = 'WORK_ORDER_REVISION')
    BEGIN
		ALTER TABLE G_WORK_ORDERS ADD DEFAULT(1) FOR WORK_ORDER_REVISION;
	END

	IF @useNewColumnNames = 1
	BEGIN
		UPDATE G_WORK_ORDERS_AUDIT SET WORK_ORDER_REVISION = AUDIT_TRAIL_REVISION WHERE WORK_ORDER_REVISION IS NULL;
	END
	ELSE
	BEGIN
		EXEC('UPDATE G_WORK_ORDERS_AUDIT SET WORK_ORDER_REVISION = ROUTE_REV WHERE WORK_ORDER_REVISION IS NULL');
	END
	ALTER TABLE G_WORK_ORDERS_AUDIT ALTER COLUMN WORK_ORDER_REVISION NUMERIC(10, 0) NOT NULL;
	
	IF NOT EXISTS (SELECT * FROM sys.all_columns c
	JOIN sys.tables t ON t.object_id = c.object_id
    JOIN sys.default_constraints d ON c.default_object_id = d.object_id
    WHERE t.name = 'G_WORK_ORDERS_AUDIT' AND c.name = 'WORK_ORDER_REVISION')
    BEGIN
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD DEFAULT(1) FOR WORK_ORDER_REVISION;
	END
	
	set @ex = dbo.indexExists('G_WORK_ORDERS_AUDIT', 'G_WORK_ORDERS_AUDIT001');
	if @ex > 0
	begin
	    drop index G_WORK_ORDERS_AUDIT.G_WORK_ORDERS_AUDIT001;
	end;
	
	set @ex = dbo.indexExists('G_WORK_ORDERS_AUDIT', 'G_WORK_ORDERS_AUDIT001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX G_WORK_ORDERS_AUDIT001 ON G_WORK_ORDERS_AUDIT (WORK_ORDER, BUSINESS_UNIT, WORK_ORDER_REVISION);
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


