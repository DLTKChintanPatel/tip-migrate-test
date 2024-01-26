/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/05/2020
   versions: 10.0.0.11
      issue: TQ-1635
       desc: Create STG_SPECIFIC_CRITERIA table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200305a'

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
	if Not exists (select * from sysobjects where name = 'STG_SPECIFIC_CRITERIA')
	  CREATE TABLE STG_SPECIFIC_CRITERIA (
		STG_SPECIFIC_CRITERIA_ID numeric(10,0) NOT NULL IDENTITY(1,1),
		BUSINESS_UNIT nvarchar(3) NOT NULL,
		CRIT_CODE nvarchar(20) NOT NULL,
		TRANS_TYPE nvarchar(1) NOT NULL,
		R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
		APPLIES_TO_RI nvarchar(1) DEFAULT 'F' NOT NULL,
		APPLIES_TO_IP nvarchar(1) DEFAULT 'F' NOT NULL,
		ACCOUNTABILITY nvarchar(1) DEFAULT 'C' NOT NULL,
		ALLOW_ATTRIBUTE_SPECS nvarchar(1) DEFAULT 'F' NOT NULL,
		APPLIES_TO_CERTIFY nvarchar(1) DEFAULT 'F' NOT NULL,
		AQL numeric(8,4),
		BILATERAL_TOLERANCE numeric(13,6),
		CLASSIFICATION nvarchar(8),
		COMPONENT_PART_NUMBER nvarchar(50),
		CRIT_DESC nvarchar(30),
		DATE_EXPIRES datetime,
		DEFECT_LOCATION nvarchar(25),
		DISPLAY_ORDER numeric(10,0),
		ENGINEERING nvarchar(1) DEFAULT 'F' NOT NULL,
		FIRSTARTICLE nvarchar(1) DEFAULT 'F' NOT NULL,
		FORCE_COMP_REPLACEMENT_COUNT numeric(10,0),
		FREQUENCY numeric(10,0),
		FREQUENCY_TYPE nvarchar(1),
		INSPECTION_LEVEL nvarchar(20),
		INSTRUCTION_TEXT nvarchar(max),
		LOT_BY_LOT nvarchar(1) DEFAULT 'T' NOT NULL,
		MANUFACTURER nvarchar(25),
		MEASUREMENT_REQ nvarchar(1) DEFAULT 'F' NOT NULL,
		MEASUREMENT_TYPE nvarchar(1) DEFAULT 'A' NOT NULL,
		MINIMUM_NUMBER_TOOLS_REQUIRED numeric(10,0),
		NEGATIVE_TOLERANCE numeric(13,6),
		NUMBER_ROWS_PER_PIECE numeric(10,0),
		OPERATION_CODE nvarchar(15),
		PART_NUMBER nvarchar(50),
		PART_REVISION nvarchar(10),
		PERCENT_QTY numeric(10,0) DEFAULT 100,
		PERIOD_TYPE nvarchar(1) DEFAULT 'N' NOT NULL,
		PERIODIC_INSP nvarchar(1) DEFAULT 'F' NOT NULL,
		PLAN_CODE nvarchar(20) DEFAULT '%',
		PO_LINE numeric(10,0),
		PO_NUMBER nvarchar(20),
		POSITIVE_TOLERANCE numeric(13,6),
		PRELOAD_QTY_TYPE nvarchar(1),
		PROCESS_CODE nvarchar(20),
		QUANTITY numeric(14,4),
		QUANTITY_TYPE nvarchar(1),
		REFERENCE_LOCATION nvarchar(20),
		REWORK nvarchar(1) DEFAULT 'F' NOT NULL,
		SKILL_LEVEL nvarchar(10),
		SOURCE_INSP nvarchar(1) DEFAULT 'F' NOT NULL,
		SPEC_MAX numeric(13,6),
		SPEC_MIN numeric(13,6),
		SUPPLIER nvarchar(30),
		TARGET numeric(13,6),
		TOLERANCE_TYPE nvarchar(1) DEFAULT 'D' NOT NULL,
		TOOL_NUMBERS_REQUIRED nvarchar(1) DEFAULT 'F' NOT NULL,
		PRVNT_IF_PRIOR_CRIT_INCMP nvarchar(1) DEFAULT 'F' NOT NULL,
		REQUIRE_REVISION nvarchar(1) DEFAULT 'F' NOT NULL,
		UNITS2 nvarchar(4),
		STEP_ORDER numeric(10,0),
		SITE_CODE nvarchar(15),
		ERROR_CODE numeric(1,0),
		ERROR_MSG nvarchar(max),
		MIN_DECIMAL_PRECISION numeric(1,0),
		HOST_LAST_MODIFIED_DATE datetime,
		HOST_LAST_IMPORT_DATE datetime default getdate() not null,
		HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
		HOST_ORGANIZATION nvarchar(10)
	  );

    if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_SPECIFIC_CRITERIA') 
	  ALTER TABLE STG_SPECIFIC_CRITERIA ADD CONSTRAINT STG_SPECIFIC_CRITERIA_PK PRIMARY KEY (STG_SPECIFIC_CRITERIA_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

