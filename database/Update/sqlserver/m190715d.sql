/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2019
   versions: 7.10.10
      issue: 
       desc: Add new tables STG_WORK_ORDER_ROUTE_HEADER and STG_WORK_ORDER_OPERATION_STEPS 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190715d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from sysobjects where name = 'STG_WORK_ORDER_ROUTE_HEADER')
    CREATE TABLE STG_WORK_ORDER_ROUTE_HEADER (
	  WORK_ORDER_ROUTE_HEADER_ID numeric(10,0) identity(1,1) NOT NULL,
	  WORK_ORDER nvarchar(50) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  MRP_ROUTE_REV nvarchar(6),
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(MAX),
	  HOST_LAST_IMPORT_DATE datetime default getdate() not null,
	  HOST_LAST_MODIFIED_DATE datetime,
	  HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION nvarchar(10),
	  TEMPLATE_ROUTE_CODE_USED nvarchar(32),
	  TEMPLATE_ROUTE_REV_USED numeric(10,0),
	  TEMPLATE_ROUTE_NUMBER_USED numeric(10,0) DEFAULT 1 NOT NULL,
	  WORK_ORDER_STATUS nvarchar(3) DEFAULT 'REL' NOT NULL
	);
	
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_WORK_ORDER_ROUTE_HEADER')
    ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER ADD CONSTRAINT STG_WORK_ORDER_ROUTE_HEADER_PK PRIMARY KEY (WORK_ORDER_ROUTE_HEADER_ID);
	
	
  if Not exists (select * from sysobjects where name = 'STG_WORK_ORDER_OPERATION_STEPS')
    CREATE TABLE STG_WORK_ORDER_OPERATION_STEPS (
	  WORK_ORDER_OPERATION_STEPS_ID numeric(10,0) identity(1,1) NOT NULL,
	  WORK_ORDER_ROUTE_HEADER_ID numeric(10,0) NOT NULL,
	  STEP_ORDER numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  STEP_ORDER_DESC nvarchar(60),
	  OPERATION_CODE nvarchar(15) NOT NULL,
	  WORK_CENTER nvarchar(30),
	  OPERATION_STATUS nvarchar(10),
	  DEPT_CODE nvarchar(20),
	  REWORK_TYPE nvarchar(1),
	  PROCESS_CODE nvarchar(20),
	  TOOL_NUM nvarchar(32),
	  PRIORITY_OVERRIDE_TYPE nvarchar(1),
	  SKILL_LEVEL nvarchar(10),
	  LAUNCH_EXTERNAL_TYPE nvarchar(1) DEFAULT 'N' NOT NULL,
	  OPERATION_REMARKS nvarchar(255),
	  ALT_OPERATION nvarchar(1) DEFAULT 'N' NOT NULL,
	  OPERATION_DESC nvarchar(60),
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(MAX),
	  OP_CONTROL_INSPECTION nvarchar(1) DEFAULT 'F' NOT NULL,
	  OP_CONTROL_MANUFACTURING nvarchar(1) DEFAULT 'F' NOT NULL,
	  OP_CONTROL_OSP nvarchar(1) DEFAULT 'F' NOT NULL,
	  HOST_LAST_IMPORT_DATE datetime,
	  STEP_ORDER_SUB numeric(10,0)
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_WORK_ORDER_OPERATION_STEPS')
    ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ADD CONSTRAINT STG_WO_OPERATION_STEPS_PK PRIMARY KEY (WORK_ORDER_OPERATION_STEPS_ID);
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	
