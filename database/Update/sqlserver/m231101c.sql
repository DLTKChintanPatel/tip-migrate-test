/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/01/2023
   versions: 10.18
      issue: 1878121
       desc: Setting MRP_ROUT_REV size to 20 characters for the tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @dupKey int
SELECT @filename = 'm231101c'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	-- Conditional logic for renamed columns: ROUTE_REV → AUDIT_TRAIL_REVISION, MRP_ROUTE_REV → ROUTING_REVISION
	DECLARE @useNewColumnNames bit = 0;
	DECLARE @routeRevCol nvarchar(50);
	DECLARE @mrpRouteRevCol nvarchar(50);

	-- Check if new column names exist
	IF COL_LENGTH('G_ROUTE_CODE', 'ROUTING_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

	IF @useNewColumnNames = 1
	BEGIN
		SET @routeRevCol = 'AUDIT_TRAIL_REVISION';
		SET @mrpRouteRevCol = 'ROUTING_REVISION';
	END
	ELSE
	BEGIN
		SET @routeRevCol = 'ROUTE_REV';
		SET @mrpRouteRevCol = 'MRP_ROUTE_REV';
	END;

	-- table: G_MANUFACTURING_PLAN
	SET @cnt = dbo.columnExists('G_MANUFACTURING_PLAN', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE G_MANUFACTURING_PLAN ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;

	-- table: G_MANUFACTURING_PLAN_AUDIT
	SET @cnt = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;

	-- table: G_WORK_ORDERS
	SET @cnt = dbo.columnExists('G_WORK_ORDERS', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE G_WORK_ORDERS ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;

	-- table: G_WORK_ORDERS_AUDIT
	SET @cnt = dbo.columnExists('G_WORK_ORDERS_AUDIT', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE G_WORK_ORDERS_AUDIT ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;

	-- table: SN_SPEC_INSTRUCTIONS
	SET @cnt = dbo.columnExists('SN_SPEC_INSTRUCTIONS', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE SN_SPEC_INSTRUCTIONS ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;

	-- table: STG_ROUTE_CODE
	SET @cnt = dbo.columnExists('STG_ROUTE_CODE', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE STG_ROUTE_CODE ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;

	-- table: STG_WORK_ORDER
	SET @cnt = dbo.columnExists('STG_WORK_ORDER', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE STG_WORK_ORDER ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;

	-- table: STG_WORK_ORDER_ROUTE_HEADER
	SET @cnt = dbo.columnExists('STG_WORK_ORDER_ROUTE_HEADER', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;

	-- MRP_ROUTE_REV column is in an index in G_ROUTE_CODE. Dropping the index and creating it again after changing the column, to avoid unwanted issues.
	SET @cnt = dbo.indexExists('G_ROUTE_CODE', 'G_ROUTE_CODE001');
	IF @cnt > 0
	BEGIN
		DROP INDEX G_ROUTE_CODE.G_ROUTE_CODE001;
	END;
	SET @cnt = dbo.columnExists('G_ROUTE_CODE', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE G_ROUTE_CODE ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;
	SET @cnt = dbo.indexExists('G_ROUTE_CODE', 'G_ROUTE_CODE001');
	IF @cnt < 1
	BEGIN
		IF @useNewColumnNames = 1
		BEGIN
			DECLARE @sqlCmd nvarchar(max);
			SET @sqlCmd = N'SELECT @dupKeyOut = COUNT(*) FROM (SELECT COUNT(*) as counts FROM G_ROUTE_CODE GROUP BY ROUTE_CODE, ROUTING_SEQUENCE_ID, ' + @routeRevCol + ', ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ' + @mrpRouteRevCol + ', ALTERNATE) AS record_counts WHERE record_counts.counts > 1';
			EXEC sp_executesql @sqlCmd, N'@dupKeyOut int OUTPUT', @dupKeyOut = @dupKey OUTPUT;
			IF @dupKey > 0
				THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_ROUTE_CODE table has multiple records. This cannot be corrected by the script and need user intervention to manually correct.', 1;
			EXEC('CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ' + @routeRevCol + ', ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ' + @mrpRouteRevCol + ', ALTERNATE)');
		END
		ELSE
		BEGIN
			EXEC sp_executesql N'
			SELECT @dupKeyOut = COUNT(*)
			FROM (
			SELECT COUNT(*) as counts FROM G_ROUTE_CODE GROUP BY ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE
			) AS record_counts
			WHERE record_counts.counts > 1
			', N'@dupKeyOut int OUTPUT', @dupKeyOut = @dupKey OUTPUT;
			IF @dupKey > 0
				THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_ROUTE_CODE table has multiple records for ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
			EXEC('CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE)');
		END;
	END;

	-- MRP_ROUTE_REV column is in an index in G_ROUTE_OPERATION_STEPS. Dropping the index and creating it again after changing the column, to avoid unwanted issues.
	SET @cnt = dbo.indexExists('G_ROUTE_OPERATION_STEPS', 'G_ROUTE_OPERATION_STEPS001');
	IF @cnt > 0
	BEGIN
		DROP INDEX G_ROUTE_OPERATION_STEPS.G_ROUTE_OPERATION_STEPS001;
	END;
	SET @cnt = dbo.columnExists('G_ROUTE_OPERATION_STEPS', @mrpRouteRevCol);
	IF @cnt > 0
	BEGIN
		EXEC('ALTER TABLE G_ROUTE_OPERATION_STEPS ALTER COLUMN ' + @mrpRouteRevCol + ' nvarchar(20)');
	END;
	SET @cnt = dbo.indexExists('G_ROUTE_OPERATION_STEPS', 'G_ROUTE_OPERATION_STEPS001');
	IF @cnt < 1
	BEGIN
		IF @useNewColumnNames = 1
		BEGIN
			DECLARE @sqlCmd2 nvarchar(max);
			SET @sqlCmd2 = N'SELECT @dupKeyOut = COUNT(*) FROM (SELECT COUNT(*) as counts FROM G_ROUTE_OPERATION_STEPS GROUP BY ROUTE_CODE, ' + @routeRevCol + ', ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ' + @mrpRouteRevCol + ', ALTERNATE) AS record_counts WHERE record_counts.counts > 1';
			EXEC sp_executesql @sqlCmd2, N'@dupKeyOut int OUTPUT', @dupKeyOut = @dupKey OUTPUT;
			IF @dupKey > 0
				THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_ROUTE_OPERATION_STEPS table has multiple records. This cannot be corrected by the script and need user intervention to manually correct.', 1;
			EXEC('CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, ' + @routeRevCol + ', ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ' + @mrpRouteRevCol + ', ALTERNATE)');
		END
		ELSE
		BEGIN
			EXEC sp_executesql N'
			SELECT @dupKeyOut = COUNT(*)
			FROM (
			SELECT COUNT(*) as counts FROM G_ROUTE_OPERATION_STEPS GROUP BY ROUTE_CODE, ROUTE_REV, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE
			) AS record_counts
			WHERE record_counts.counts > 1
			', N'@dupKeyOut int OUTPUT', @dupKeyOut = @dupKey OUTPUT;
			IF @dupKey > 0
				THROW 50001, 'Cannot CREATE UNIQUE INDEX. G_ROUTE_OPERATION_STEPS table has multiple records for ROUTE_CODE, ROUTE_REV, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
			EXEC('CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, ROUTE_REV, ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV, ALTERNATE)');
		END;
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
END
GO