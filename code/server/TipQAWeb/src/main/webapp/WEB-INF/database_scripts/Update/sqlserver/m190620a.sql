/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 19/06/2019
   versions: 7.10.9
      issue: TQ-102
       desc: Add new staging table: STG_ROUTE_CODE, STG_OPERATION
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190620a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  if Not exists (select * from sysobjects where name = 'STG_ROUTE_CODE')
    CREATE TABLE STG_ROUTE_CODE (
	  ROUTE_CODE_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  ROUTE_CODE nvarchar(32) NOT NULL,
	  OPERATION_CODE nvarchar(15) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  WORK_ORDER nvarchar(50),
	  MRP_ROUTE_REV nvarchar(6),
	  ROUTE_DESC nvarchar(60),
	  SUPERSEDE_PREV nvarchar(1) DEFAULT ('F') NOT NULL,
	  STEP_ORDER numeric(10,0) NOT NULL,
	  OPERATION_DESC nvarchar(60),
	  OPERATION_REMARKS nvarchar(255),
	  WORK_CENTER nvarchar(30),
	  OPERATION_STATUS nvarchar(10),
	  DEPT_CODE nvarchar(20),
	  REWORK_TYPE nvarchar(1),
	  PROCESS_CODE nvarchar(20),
	  TOOL_NUM nvarchar(32),
	  PRIORITY_OVERRIDE_TYPE nvarchar(1),
	  SKILL_LEVEL nvarchar(10),
	  LAUNCH_EXTERNAL_TYPE nvarchar(1) DEFAULT ('N') NOT NULL,
	  WHO_MODIFIED nvarchar(8),
	  DATE_MODIFIED datetime,
	  STEP_ORDER_DESC nvarchar(60),
	  ALT_OPERATION nvarchar(1) DEFAULT ('F') NOT NULL,
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(max),
	  OP_CONTROL_INSPECTION nvarchar(1),
	  OP_CONTROL_MANUFACTURING nvarchar(1),
	  OP_CONTROL_OSP nvarchar(1),
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  HOST_LAST_IMPORT_DATE DATETIME default getdate() not null,
	  HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION nvarchar(10), 
	  TYPE_RECORD NVARCHAR(10),
	  ROUTE_RELEASED NVARCHAR(1) default 'F' NOT NULL,
	  ROUTE_TYPE NVARCHAR(1) default 'S' NOT NULL,
	  ROUTING_SEQUENCE_ID numeric(10, 0) default 1 NOT NULL,
	  ALTERNATE NVARCHAR(10)
	);
	
  if Not exists (select * from sysobjects where name = 'STG_OPERATION')
    CREATE TABLE STG_OPERATION (
	  OPERATION_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  LAST_UPDATE_DATE DATETIME,
	  ORGANIZATION_ID numeric(10, 0) NOT NULL,
	  OPERATION_CODE nvarchar(4) NOT NULL,
	  OPERATION_DESC NVARCHAR(240),
	  DEPARTMENT_CODE nvarchar(10) NOT NULL,
	  DEPARTMENT_ID numeric(10, 0) NOT NULL,
	  STANDARD_OPERATION_ID numeric(10, 0) NOT NULL,
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(max)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190620a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_ROUTE_CODE')
    ALTER TABLE STG_ROUTE_CODE ADD CONSTRAINT STG_ROUTE_CODE_PK PRIMARY KEY (ROUTE_CODE_ID);
	
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_OPERATION')
    ALTER TABLE STG_OPERATION ADD CONSTRAINT STG_OPERATION_PK PRIMARY KEY (OPERATION_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
