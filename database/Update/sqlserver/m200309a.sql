/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/09/2020
   versions: 10.0.0.11
      issue: TQ-1629
       desc: Create STG_GAGE_MASTER table and added agent columns in base tables of GAGE agent
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200309a'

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

	set @ex = dbo.tableExists('STG_GAGE_MASTER');
	if @ex < 1
	begin
		CREATE TABLE STG_GAGE_MASTER (
			STG_GAGE_MASTER_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
			TOOL_NUM nvarchar(32) NOT NULL,
			STOCK_ROOM nvarchar(2) NOT NULL,
			GTYPE nvarchar(4) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			CATEGORY nvarchar(5) NULL,
			LOCATION nvarchar(25) NULL,
			TOOL_NUM_DESC nvarchar(40) NULL,
			PART_NUMBER nvarchar(50) NULL,
			PART_REVISION nvarchar(10) NULL,
			FIXED_ASSET_NUMBER nvarchar(20) NULL,
			PO_NUMBER nvarchar(20) NULL,
			LINE_NUMBER numeric(10,0) NULL,
			PURCHASE_DATE datetime NULL,
			CAL_INT_OR_EXT nvarchar(1) DEFAULT 'I' NOT NULL,
			CERTIFICATE_NUM nvarchar(30) NULL,
			FREQUENCY numeric(10,0) NULL,
			FREQUENCY_TYPE nvarchar(8) NULL,
			COMM_REF_NUM nvarchar(81) NULL,
			LAST_CAL_DATE datetime NULL,
			LAST_CAL_BY nvarchar(8) NULL,
			CAL_DUE_DATE datetime NULL,
			TOTAL_NUM_USES numeric(10,0) NULL,
			GT_STATUS_CODE nvarchar(4) DEFAULT 'NEW' NOT NULL,
			STATUS_CODE_LOGIN nvarchar(8) NULL,
			STATUS_CODE_DATE datetime NULL,
			MANUFACTURER nvarchar(25) NULL,
			MANUFACTURER_SN nvarchar(20) NULL,
			MODEL_NUM nvarchar(50) NULL,
			LAST_ACTIVITY_DATE datetime NULL,
			TRANS_TYPE nvarchar(1) DEFAULT 'A' NOT NULL,
			R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
			CAL_STANDARD nvarchar(1) DEFAULT 'F' NOT NULL,
			ENVIRONMENT_NUM nvarchar(7) NULL,
			TOOL_NUM_COST numeric(15,4) NULL,
			RANGE_NUM nvarchar(50) NULL,
			USE_AS_TST_STATION nvarchar(1) DEFAULT 'F' NOT NULL,
			DATE_MODIFIED datetime NULL,
			WHO_MODIFIED nvarchar(8) NULL,
			TOOL_CLASS nvarchar(10) NULL,
			TEST_STATION_NUM nvarchar(20) NULL,
			OWNING_DEPARTMENT nvarchar(20) NULL,
			FIRMWARE_REVISION nvarchar(20) NULL,
			ERROR_CODE numeric(1,0) NULL,
			ERROR_MSG nvarchar(MAX) NULL,
			OWNING_CONTRACT nvarchar(130) NULL,
			CONTRACT_AUTH_DOC nvarchar(20) NULL,
			CONTRACT_AUTH_DATE datetime NULL,
			CONTRACT_POST_DATE datetime NULL,
			OWNING_ORGANIZATION nvarchar(30) NULL,
			UNIT_OF_MEASURE nvarchar(4)  NULL,
			WEIGHT nvarchar(10) NULL,
			NATO_STOCKROOM_NUMBER nvarchar(20) NULL,
			LOANTYPE nvarchar(30) NULL,
			INDUSTRIAL_SEC_CLASS nvarchar(20)  NULL,
			CUSTODIAN nvarchar(30)  NULL,
			INV_DATE datetime NULL,
			INV_REF_DOC nvarchar(20) NULL,
			INV_REF_DOC_DATE datetime NULL,
			INV_POST_DATE datetime NULL,
			INV_LAST_ACCOUNTED nvarchar(1)  DEFAULT 'F' NOT NULL,
			TOOL_QUANTITY numeric(10,0) NULL,
			COST numeric(15,4) NULL,
			EXTENDED_COST numeric(15,4) NULL,
			FED_SUPPLY_CODE nvarchar(8)  NULL,
			FED_SUPPLY_CLASS nvarchar(10)  NULL,
			LOCATION_CODE nvarchar(60)  NULL,
			GT_MASTER_MTSN numeric(10,0) NULL,
			HOST_LAST_IMPORT_DATE datetime default (getdate()) not null,
			HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
			HOST_LAST_MODIFIED_DATE datetime,
			HOST_ORGANIZATION nvarchar(10),
			CONSTRAINT STG_GAGE_MASTER_PK PRIMARY KEY (STG_GAGE_MASTER_PK)
		);
		
	end;
	
	set @ex = dbo.columnExists('GT_MASTER', 'HOST_ORGANIZATION');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER ADD HOST_ORGANIZATION NVARCHAR(10) NULL;
	end;
	
	set @ex = dbo.columnExists('GT_MASTER', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER ADD HOST_LAST_IMPORT_DATE DATETIME NULL;
	end;
	
	set @ex = dbo.columnExists('GT_MASTER', 'HOST_MRP_TYPE');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER ADD HOST_MRP_TYPE NVARCHAR(20) NULL;
	end;
	
	set @ex = dbo.columnExists('GT_MASTER_HIST', 'HOST_ORGANIZATION');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER_HIST ADD HOST_ORGANIZATION NVARCHAR(10) NULL;
	end;
	
	set @ex = dbo.columnExists('GT_MASTER_HIST', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER_HIST ADD HOST_LAST_IMPORT_DATE DATETIME NULL;
	end;
	
	set @ex = dbo.columnExists('GT_MASTER_HIST', 'HOST_MRP_TYPE');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER_HIST ADD HOST_MRP_TYPE NVARCHAR(20) NULL;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go











