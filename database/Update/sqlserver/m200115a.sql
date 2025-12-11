/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Munish
       date: 01/14/2020
    versions: 10.0.0.09
      issue: 38817
       desc: Add MRP_ROUTE_REV to the G_MANUFACTURING_PLAN table and making Routing to be host version specific.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200115a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
	-- Conditional logic for renamed columns: ROUTE_REV → AUDIT_TRAIL_REVISION, MRP_ROUTE_REV → ROUTING_REVISION
	DECLARE @useNewColumnNames bit = 0;
	DECLARE @dbFieldValue nvarchar(100);
	IF COL_LENGTH('G_ROUTE_CODE', 'ROUTING_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

	IF @useNewColumnNames = 1
		SET @dbFieldValue = 'G_MANUFACTURING_PLAN.ROUTING_REVISION';
	ELSE
		SET @dbFieldValue = 'G_MANUFACTURING_PLAN.MRP_ROUTE_REV';

	IF COL_LENGTH('G_MANUFACTURING_PLAN','MRP_ROUTE_REV') IS NULL AND COL_LENGTH('G_MANUFACTURING_PLAN','ROUTING_REVISION') IS NULL
		alter table G_MANUFACTURING_PLAN add MRP_ROUTE_REV nvarchar(6);

	IF COL_LENGTH('G_MANUFACTURING_PLAN_AUDIT','MRP_ROUTE_REV') IS NULL AND COL_LENGTH('G_MANUFACTURING_PLAN_AUDIT','ROUTING_REVISION') IS NULL
		alter table G_MANUFACTURING_PLAN_AUDIT add MRP_ROUTE_REV nvarchar(6);

	IF COL_LENGTH('STG_WORK_ORDER','MRP_ROUTE_REV') IS NULL AND COL_LENGTH('STG_WORK_ORDER','ROUTING_REVISION') IS NULL
		alter table STG_WORK_ORDER add MRP_ROUTE_REV nvarchar(6);
	IF COL_LENGTH('STG_WORK_ORDER','ALTERNATE') IS NULL
		alter table STG_WORK_ORDER add ALTERNATE nvarchar(10);

	if Not exists (select * from Q_FIELD where ID = 885)
		EXEC('insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values(885, ''MRP_REVISION'', ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'', ''' + @dbFieldValue + ''', ''T'')');

	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 885)
		insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) values('MANUFAC_PLAN', 885, 10, 'MANUFACTURING_PLAN_INFO_FIELDS', 'text');

	if Not exists (select * from Q_TYPE_QUICKFIELD where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 885)
		insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) values('MANUFAC_PLAN', 885, 10);

	if exists (select * from sysindexes where name = 'G_ROUTE_CODE001')
		drop index G_ROUTE_CODE.G_ROUTE_CODE001;
	if Not exists (select * from sysindexes where name = 'G_ROUTE_CODE001')
	BEGIN
		IF @useNewColumnNames = 1
			CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, AUDIT_TRAIL_REVISION, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ROUTING_REVISION);
		ELSE
			CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV);
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go