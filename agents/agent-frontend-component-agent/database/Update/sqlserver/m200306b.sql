/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/06/2019
   versions: WEB
      issue: TQ-1631
       desc: New Tables STG_NC_HEADER, STG_NC_DETAIL. Add columns to NONCONFORM/HIST.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200306b'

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

	set @ex = dbo.tableExists('STG_NC_HEADER');
	if @ex < 1
	begin
		CREATE TABLE STG_NC_HEADER(
			HEADER_ID numeric(10,0) identity(1, 1) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			NC_PN nvarchar(50) NULL,
			NC_TYPE nvarchar(2) NULL,
			NC_SUPPLIER nvarchar(30) NULL,
			MOD_LINK_SN numeric(10,0) NULL,
			NC_WHO_RESP nvarchar(10) NULL,
			NC_SUMMARY nvarchar(255) NULL,
			NC_QTY_NC numeric(14,4) NULL,
			NC_LOT_QTY numeric(14,4) NULL,
			NC_QTY_INSP numeric(14,4) NULL,
			NC_DATE_CREAT datetime NULL,
			NC_PO nvarchar(20) NULL,
			NC_LN numeric(10,0) NULL,
			NC_REC_NUM nvarchar(50) NULL,
			NC_INSPECTOR nvarchar(8) NULL,
			NC_SUP_PN nvarchar(50) NULL,
			NC_DRAW_NUM nvarchar(30) NULL,
			NC_DRAW_REV nvarchar(4) NULL,
			NC_BUYER nvarchar(12) NULL,
			NC_CONTRACT nvarchar(130) NULL,
			NC_PROJECT nvarchar(50) NULL,
			NC_PRIORITY nvarchar(10) NULL,
			MOD_LINK_FROM nvarchar(3) NULL,
			NC_PROGRAMCODE nvarchar(20) NULL,
			NC_LOCATION nvarchar(20) NULL,
			NC_FACTORY_CODE nvarchar(10) NULL,
			NC_PN_REV nvarchar(10) NULL,
			NC_REFERENCE_DOC nvarchar(15) NULL,
			OPERATION_CODE nvarchar(15) NULL,
			MANUFACTURER nvarchar(25) NULL,
			R_STATUS nvarchar(1) NOT NULL DEFAULT 'A',
			TRANS_TYPE nvarchar(1) NOT NULL DEFAULT 'A',
			SITE_CODE nvarchar(15) NULL,
			WORK_ORDER nvarchar(50) NULL,
			WORK_CENTER nvarchar(30) NULL,
			WORK_SUPERVISOR nvarchar(8) NULL,
			CUSTOMER_NUMBER nvarchar(30) NULL,
			NC_END_ITEM_SN nvarchar(40) NULL,
			ERROR_CODE numeric(1,0) NULL,
			ERROR_MSG nvarchar(MAX) NULL,
			HOST_LAST_IMPORT_DATE datetime NOT NULL DEFAULT getdate(),
			HOST_LAST_MODIFIED_DATE datetime NULL,
			HOST_MRP_TYPE nvarchar(20) NOT NULL DEFAULT 'TIPQA',
			HOST_ORGANIZATION nvarchar(10) NULL,
			NC_PART_CRITICALITY nvarchar(15) NULL,
			PROCESS_CODE nvarchar(20) NULL,
			PART_FAMILY nvarchar(50) NULL,
			NC_TOOL_NUM nvarchar(32) NULL,
			BIN_LOCATION_CODE nvarchar(60) NULL, 
			CONSTRAINT STG_NC_HEADER_PK PRIMARY KEY (HEADER_ID)
		);
	end;

	set @ex = dbo.tableExists('STG_NC_DETAIL');
	if @ex < 1
	begin
		CREATE TABLE STG_NC_DETAIL(
			DETAIL_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
			HEADER_ID numeric(10,0) NOT NULL,
			DETAIL_TYPE nvarchar(1) NOT NULL,
			NC_LETTER nvarchar(2) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			LINE_NUMBER numeric(10,0) NULL,
			LINE_QTY numeric(14,4) NULL,
			CAUSE_CODE nvarchar(3) NULL,
			DISPOSITION nvarchar(3) NULL,
			DEFECT_CODE nvarchar(8) NULL,
			CORR_CODE nvarchar(4) NULL,
			LOGINID nvarchar(8) NULL,
			NDATE datetime NULL,
			DEFECT_QTY numeric(14,4) NULL,
			PHYSICAL_QTY numeric(14,4) NULL,
			NCLINE_MTSN numeric(10,0) NULL,
			CORRECT_MTSN numeric(10,0) NULL,
			CAUSE_MTSN numeric(10,0) NULL,
			DISP_MTSN numeric(10,0) NULL,
			CLOSE_MTSN numeric(10,0) NULL,
			COMPONENT_PN nvarchar(50) NULL,
			COMPONENT_SN nvarchar(40) NULL,
			R_STATUS nvarchar(1) NOT NULL DEFAULT 'A',
			TRANS_TYPE nvarchar(1) NOT NULL DEFAULT 'A',
			ATTACHMENT_GRP numeric(10,0) NULL,
			PROCESS_CODE nvarchar(20) NULL,
			REFERENCE_DESIGNATOR nvarchar(255) NULL,
			ERROR_CODE numeric(1,0) NULL,
			ERROR_MSG nvarchar(MAX) NULL,
			CONSTRAINT STG_NC_DETAIL_PK PRIMARY KEY (DETAIL_ID)
		);
	end;

	set @ex = dbo.tableExists('STG_NC_SERIAL');
	if @ex < 1
	begin
		CREATE TABLE STG_NC_SERIAL(
			DETAIL_SN_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
			DETAIL_ID numeric(10,0) NOT NULL,
			SERIAL_NUMBER nvarchar(40) NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			R_STATUS nvarchar(1) NOT NULL DEFAULT 'A',
			TRANS_TYPE nvarchar(1) NOT NULL DEFAULT 'A',
			HEAT_CODE nvarchar(20) NULL,
			DATE_CODE nvarchar(20) NULL,
			LOT_CODE nvarchar(50) NULL,
			TRACE_CODE nvarchar(60) NULL,
			MOD_LINK_TRANSACT_SN numeric(10,0) NULL,
			QUANTITY numeric(14,4) NOT NULL,
			ERROR_CODE numeric(1,0) NULL,
			ERROR_MSG nvarchar(MAX) NULL,
			CONSTRAINT STG_NC_SERIAL_PK PRIMARY KEY (DETAIL_SN_ID)
		);
	end;

	set @ex = dbo.columnExists('NONCONFORM', 'HOST_MRP_TYPE');
	if @ex < 1
	begin
		ALTER TABLE NONCONFORM ADD HOST_MRP_TYPE nvarchar(20);
	end;

	set @ex = dbo.columnExists('NONCONFORM', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
		ALTER TABLE NONCONFORM ADD HOST_LAST_IMPORT_DATE datetime;
	end;

	set @ex = dbo.columnExists('NONCONFORM_HIST', 'HOST_MRP_TYPE');
	if @ex < 1
	begin
		ALTER TABLE NONCONFORM_HIST ADD HOST_MRP_TYPE nvarchar(20);
	end;

	set @ex = dbo.columnExists('NONCONFORM_HIST', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
		ALTER TABLE NONCONFORM_HIST ADD HOST_LAST_IMPORT_DATE datetime;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go