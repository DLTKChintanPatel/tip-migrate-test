/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/28/2020
      issue: TQ-1953
       desc: Populate MRP_ROUTE_REV and ALTERNATE of G_ROUTE_OPERATION_STEPS AND SN_SPEC_INSTRUCTIONS from matching G_ROUTE_CODE
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200129e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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

	-- Determine which column naming convention is in use
	DECLARE @useNewColumnNames bit = 0;
	DECLARE @mrpRouteRevCol NVARCHAR(50);
	DECLARE @routeRevCol NVARCHAR(50);
	DECLARE @sql1 NVARCHAR(MAX);
	DECLARE @sql2 NVARCHAR(MAX);

	IF COL_LENGTH('G_ROUTE_CODE', 'ROUTING_REVISION') IS NOT NULL
	BEGIN
		SET @useNewColumnNames = 1;
		SET @mrpRouteRevCol = 'ROUTING_REVISION';
		SET @routeRevCol = 'AUDIT_TRAIL_REVISION';
	END
	ELSE
	BEGIN
		SET @mrpRouteRevCol = 'MRP_ROUTE_REV';
		SET @routeRevCol = 'ROUTE_REV';
	END

	-- Build and execute dynamic SQL for G_ROUTE_OPERATION_STEPS
	SET @sql1 = N'
		UPDATE G_ROUTE_OPERATION_STEPS
		SET    ' + @mrpRouteRevCol + ' = G_ROUTE_CODE.' + @mrpRouteRevCol + ',
			   ALTERNATE = G_ROUTE_CODE.ALTERNATE
		FROM   G_ROUTE_CODE
		WHERE  G_ROUTE_CODE.ROUTE_CODE = G_ROUTE_OPERATION_STEPS.ROUTE_CODE
			   AND G_ROUTE_CODE.BUSINESS_UNIT = G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT
			   AND G_ROUTE_CODE.ROUTE_NUMBER = G_ROUTE_OPERATION_STEPS.ROUTE_NUMBER
			   AND G_ROUTE_CODE.ROUTING_SEQUENCE_ID = G_ROUTE_OPERATION_STEPS.ROUTING_SEQUENCE_ID
			   AND G_ROUTE_CODE.PLAN_NUMBER = G_ROUTE_OPERATION_STEPS.PLAN_NUMBER
			   AND G_ROUTE_CODE.PLAN_REVISION = G_ROUTE_OPERATION_STEPS.PLAN_REVISION
			   AND G_ROUTE_CODE.' + @routeRevCol + ' = G_ROUTE_OPERATION_STEPS.' + @routeRevCol;

	EXEC sp_executesql @sql1;

	-- Build and execute dynamic SQL for SN_SPEC_INSTRUCTIONS
	SET @sql2 = N'
		UPDATE
			SN_SPEC_INSTRUCTIONS
		SET
			' + @mrpRouteRevCol + ' = A.' + @mrpRouteRevCol + ',
			ALTERNATE = A.ALTERNATE
		FROM
			G_ROUTE_CODE A,
			SN_SPEC_INSTRUCTIONS_EXT
		WHERE
			A.ROUTE_CODE = SN_SPEC_INSTRUCTIONS.ROUTE_CODE
			AND A.BUSINESS_UNIT = SN_SPEC_INSTRUCTIONS.BUSINESS_UNIT
			AND A.ROUTE_NUMBER = SN_SPEC_INSTRUCTIONS.ROUTE_NUMBER
			AND A.PLAN_NUMBER = SN_SPEC_INSTRUCTIONS_EXT.PLAN_NUMBER
			AND A.PLAN_REVISION = SN_SPEC_INSTRUCTIONS_EXT.PLAN_REVISION
			AND SN_SPEC_INSTRUCTIONS.SPEC_INST_SN = SN_SPEC_INSTRUCTIONS_EXT.SPEC_INST_SN
			AND SN_SPEC_INSTRUCTIONS.BUSINESS_UNIT = SN_SPEC_INSTRUCTIONS_EXT.BUSINESS_UNIT
			AND SN_SPEC_INSTRUCTIONS.SPEC_INST_REV = SN_SPEC_INSTRUCTIONS_EXT.SPEC_INST_REV
			AND A.' + @routeRevCol + ' = (
			SELECT
				MAX(' + @routeRevCol + ')
			FROM
				G_ROUTE_CODE B
			WHERE
				A.ROUTE_CODE = B.ROUTE_CODE
				AND A.BUSINESS_UNIT = B.BUSINESS_UNIT
				AND A.ROUTE_NUMBER = B.ROUTE_NUMBER
				AND A.ROUTING_SEQUENCE_ID = B.ROUTING_SEQUENCE_ID
				AND A.PLAN_NUMBER = B.PLAN_NUMBER
				AND A.PLAN_REVISION = B.PLAN_REVISION )';

	EXEC sp_executesql @sql2;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go