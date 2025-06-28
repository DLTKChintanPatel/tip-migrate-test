/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 06/17/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Create New Table RSK_RECORD_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210618c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	set @ex = dbo.tableExists('RSK_RECORD_HIST');
	if @ex < 1
	begin
		CREATE TABLE RSK_RECORD_HIST (
      RSKSN numeric(10,0) NOT NULL,
      RSKNUMBER nvarchar(10) NOT NULL,
      RSK_STATUS nvarchar(3) NULL,
      RSK_WHO_RESP nvarchar(10) NULL,
      RSK_DEPT_RESP nvarchar(20) NULL,
      RSK_TYPE nvarchar(2) NULL,
      TYPE_REV numeric(10,0) NULL,
      RSK_REV nvarchar(2) NULL,
      RSK_SUMMARY nvarchar(255) NULL,
      RSK_PO nvarchar(20) NULL,
      RSK_LN numeric(10,0) NULL,
      RELEASE_NUM numeric(10,0) NULL,
      RSK_SUP_PN nvarchar(50) NULL,
      RSK_SUPPLIER nvarchar(30) NULL,
      SITE_CODE nvarchar(15) NULL,
      RSK_DATE_CREAT datetime NULL,
      MFG_PART_NUMBER nvarchar(50) NULL,
      RSK_PN nvarchar(50) NULL,
      RSK_PN_REV nvarchar(20) NULL,
      RSK_COMMODITY nvarchar(81) NULL,
      RSK_MODEL_NUMBER nvarchar(50) NULL,
      RSK_PART_CRITICALITY nvarchar(15) NULL,
      RSK_MSL_LEVEL nvarchar(2) NULL,
      PRODUCT_GROUP nvarchar(16) NULL,
      PRODUCT_SUBGROUP nvarchar(10) NULL,
      ALTERNATE nvarchar(50) NULL,
      RSK_CONTRACT nvarchar(130) NULL,
      RSK_PROJECT nvarchar(50) NULL,
      RSK_PRIORITY nvarchar(30) NULL,
      RSK_PROGRAMCODE nvarchar(20) NULL,
      RSK_DRAW_NUM nvarchar(30) NULL,
      RSK_DRAW_REV nvarchar(10) NULL,
      PLANNER nvarchar(12) NULL,
      RSK_BUYER nvarchar(12) NULL,
      RSK_INSPECTOR nvarchar(8) NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED datetime NULL,
      CUSTOMER_NUMBER nvarchar(30) NULL,
      SALES_ORDER_NUMBER nvarchar(20) NULL,
      SALES_ORDER_LINE_NUMBER nvarchar(10) NULL,
      DUE_DATE datetime NULL,
      RSK_EXTENSION datetime NULL,
      SCHEDULE_STATUS nvarchar(10) NULL,
      CATEGORY nvarchar(30) NULL,
      OWNER nvarchar(8) NULL,
      PROCESSING_MTSN numeric(10,0) NOT NULL,
      PROCESSING_ATTACH_GRP numeric(10,0) NOT NULL,
      IS_PROCESSING_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_PROCESSING_ATTACH_REVISED nvarchar(1) NOT NULL,
      TASK_PLAN_COMPLETE nvarchar(1) NOT NULL,
      APPROVAL_MTSN numeric(10,0) NULL,
      ATTACH_GRP_APPR numeric(10,0) NOT NULL,
      IS_APPROVAL_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_APPROVAL_ATTACHMENT_REVISED nvarchar(1) NOT NULL,
      RSK_DOCUMENT_COMPLETED nvarchar(1) NOT NULL,
      CLOSURE_MTSN numeric(10,0) NOT NULL,
      CLOSURE_ATTACHMENT_GRP numeric(10,0) NOT NULL,
      IS_CLOSURE_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_CLOSURE_ATTACHMENT_REVISED nvarchar(1) NOT NULL,
      PROCESS_DATE_WP datetime NULL,
      PROCESS_DATE_APPR datetime NULL,
      PROCESS_DATE_WCL datetime NULL,
      PROCESS_DATE_CLS datetime NULL,
      NEXT_ESC_DATE datetime NULL,
      LAST_ESC_LOGINID nvarchar(8) NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      REVISION numeric(10,0) NOT NULL,
      RSK_RECORD_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT RSK_RECORD_HIST_PK PRIMARY KEY (RSK_RECORD_HIST_PK)
    );
    CREATE UNIQUE INDEX RSK_RECORD_HIST001 ON dbo.RSK_RECORD_HIST (  RSKSN , REVISION, BUSINESS_UNIT );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
