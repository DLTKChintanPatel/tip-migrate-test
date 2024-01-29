/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 13/06/2019
   versions: 7.10.9
      issue: TQ-96
       desc: Add new staging table for WORK_ORDER
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190613a'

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
  if Not exists (select * from sysobjects where name = 'STG_WORK_ORDER')
    CREATE TABLE STG_WORK_ORDER (
	  WORK_ORDER_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  WORK_ORDER nvarchar(50) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  PART_NUMBER nvarchar(50),
	  ORDER_QTY numeric(14,4),
	  PROJECT nvarchar(50),
	  JOB_DATE DATETIME,
	  SCH_COMPLETE_DATE DATETIME,
	  PLANNER nvarchar(12),
	  PART_REVISION nvarchar(10),
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  PART_STD_COST numeric(15,4),
	  CONFIG_EFF_DATE DATETIME,
	  BOM_CONFIG_ID nvarchar(20),
	  PRODUCT_GROUP nvarchar(10),
	  PRODUCT_SUBGROUP nvarchar(10),
	  FRACAS_IDENTIFIER nvarchar(15),
	  ACTUAL_COST numeric(15,4),
	  WORK_SUPERVISOR nvarchar(8),
	  WORK_ORDER_TYPE nvarchar(10) DEFAULT ('P') NOT NULL,
	  ACCT_CLASS_CODE nvarchar(20),
	  REPAIR_NUMBER nvarchar(30),
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(max),
	  WORK_ORDER_STATUS nvarchar(3),
	  WAREHOUSE nvarchar(8),
	  TOTAL_INCURRED_COST numeric(15,4),
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  HOST_LAST_IMPORT_DATE DATETIME default getdate() not null,
	  HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION nvarchar(10)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190613a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_WORK_ORDER')
    ALTER TABLE STG_WORK_ORDER ADD CONSTRAINT STG_WORK_ORDER_PK PRIMARY KEY (WORK_ORDER_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
