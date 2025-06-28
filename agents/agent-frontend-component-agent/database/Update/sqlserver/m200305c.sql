/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/05/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Create GT Calibration agent's stage table and add agent column in base table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200305c'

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
	if Not exists (select * from sysobjects where name = 'STG_GT_CAL_RECORD')
	  CREATE TABLE STG_GT_CAL_RECORD (
		TOOL_NUM NVARCHAR(32) NULL,
		START_DATE DATETIME NULL,
		COMPLETE_DATE DATETIME NULL,
		CAL_DUE_DATE DATETIME NULL,
		NEXT_CAL_DATE DATETIME NULL,
		END_LOGINID NVARCHAR(8) NULL,
		CAL_COMPLETE NVARCHAR(1) NOT NULL,
		CERTIFICATE_NUM NVARCHAR(30) NULL,
		NCSN NUMERIC(10,0) NULL,
		CAL_PASS_FAIL NVARCHAR(1) NULL,
		CAL_RECORD_MTSN NUMERIC(10,0) NULL,
		CAL_ADJ_REQ NVARCHAR(1) NULL,
		ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
		V_NUMBER NVARCHAR(30) NULL,
		STARTED_BY NVARCHAR(8) NULL,
		WHO_MODIFIED NVARCHAR(8) NULL,
		DATE_MODIFIED DATETIME NULL,
		TEMPERATURE NUMERIC(5,2) NULL,
		HUMIDITY NUMERIC(5,2) NULL,
		PM_TYPE NVARCHAR(15) NULL,
		CAL_TYPE NVARCHAR(1) NOT NULL,
		PM_COMPLETE NVARCHAR(1) NOT NULL,
		SITE_CODE NVARCHAR(15) NULL,
		BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
		TRANS_TYPE NVARCHAR(1) DEFAULT 'A' NOT NULL,
		ERROR_CODE NUMERIC(1,0) NULL,
		ERROR_MSG NVARCHAR(MAX) NULL,
		HOST_LAST_MODIFIED_DATE DATETIME NULL,
		HOST_LAST_IMPORT_DATE DATETIME DEFAULT getDate() NOT NULL,
		HOST_MRP_TYPE NVARCHAR(20) DEFAULT 'TIPQA' NOT NULL,
		HOST_ORGANIZATION NVARCHAR(10) NULL,
		STG_GT_CAL_RECORD_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
		CONSTRAINT STG_GT_CAL_RECORD_PK PRIMARY KEY (STG_GT_CAL_RECORD_PK)
	  );
	
	IF COL_LENGTH('GT_CAL_RECORD','HOST_ORGANIZATION') IS NULL
	  ALTER TABLE GT_CAL_RECORD ADD HOST_ORGANIZATION NVARCHAR(10) NULL;
	
	IF COL_LENGTH('GT_CAL_RECORD','HOST_LAST_IMPORT_DATE') IS NULL
	  ALTER TABLE GT_CAL_RECORD ADD HOST_LAST_IMPORT_DATE DATETIME NULL;
	
	IF COL_LENGTH('GT_CAL_RECORD','HOST_MRP_TYPE') IS NULL
	  ALTER TABLE GT_CAL_RECORD ADD HOST_MRP_TYPE NVARCHAR(20) NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


