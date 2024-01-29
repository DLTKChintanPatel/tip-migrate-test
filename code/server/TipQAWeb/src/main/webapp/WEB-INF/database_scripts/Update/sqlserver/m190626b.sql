/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: TQ-101
       desc: Stage table for Repire order agent
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190626b'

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
  if Not exists (select * from sysobjects where name = 'STG_REPAIR_ORDER')
    CREATE TABLE STG_REPAIR_ORDER (
	  REPAIR_ORDER_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  REPAIR_NUMBER nvarchar(30) NOT NULL,
	  WORK_ORDER nvarchar(50) not null,
	  PART_NUMBER nvarchar(50) NOT NULL,
	  PART_REVISION nvarchar(10),
	  SERIAL_NUMBER nvarchar(40),
	  PROBLEM_DESCRIPTION nvarchar(80),
	  CUSTOMER_NUMBER nvarchar(30),
	  SERVICE_REQUEST_NUMBER nvarchar(64),
	  REQUEST_TYPE nvarchar(90),
	  DATE_CREATED datetime NOT NULL,
	  DATE_CLOSED datetime,
	  RESOLVE_BY_DATE datetime,
	  PROMISE_DATE datetime,
	  QUANTITY numeric(14,4),
	  UNIT_OF_MEASURE nvarchar(3),
	  QUANTITY_RCVD numeric(14,4),
	  QUANTITY_SHIPPED numeric(14,4),
	  QUANTITY_IN_WIP numeric(14,4),
	  BUSINESS_UNIT nvarchar(3) not null,
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(MAX),
	  HOST_LAST_IMPORT_DATE datetime,
	  HOST_MRP_TYPE nvarchar(12),
	  HOST_ORGANIZATION nvarchar(10),
	  HOST_LAST_MODIFIED_DATE datetime
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190626b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_REPAIR_ORDER')
    alter table STG_REPAIR_ORDER add constraint STG_REPAIR_ORDER_PK primary key (REPAIR_ORDER_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
