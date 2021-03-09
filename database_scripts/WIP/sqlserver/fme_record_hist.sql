/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/09/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: New process History Table FME_RECORD_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_record_hist'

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

	set @ex = dbo.tableExists('FME_RECORD_HIST');
	if @ex < 1
	begin
		CREATE TABLE FME_RECORD_HIST (
      FMESN numeric(10,0) NOT NULL,
      FMENUMBER nvarchar(10) NOT NULL,
      FME_STATUS nvarchar(3) NULL,
      FME_WHO_RESP nvarchar(10) NULL,
      FME_DEPT_RESP nvarchar(20) NULL,
      FME_TYPE nvarchar(2) NULL,
      TYPE_REV numeric(10,0) NULL,
      FME_REV nvarchar(2) NULL,
      FME_SUMMARY nvarchar(255) NULL,
      FME_PO nvarchar(20) NULL,
      FME_LN numeric(10,0) NULL,
      RELEASE_NUM numeric(10,0) NULL,
      FME_SUP_PN nvarchar(50) NULL,
      FME_SUPPLIER nvarchar(30) NULL,
      SITE_CODE nvarchar(15) NULL,
      FME_DATE_CREAT datetime NULL,
      MFG_PART_NUMBER nvarchar(50) NULL,
      FME_PN nvarchar(50) NULL,
      FME_PN_REV nvarchar(20) NULL,
      FME_COMMODITY nvarchar(81) NULL,
      FME_MODEL_NUMBER nvarchar(50) NULL,
      FME_PART_CRITICALITY nvarchar(15) NULL,
      FME_MSL_LEVEL nvarchar(2) NULL,
      PRODUCT_GROUP nvarchar(16) NULL,
      PRODUCT_SUBGROUP nvarchar(10) NULL,
      ALTERNATE nvarchar(50) NULL,
      FME_CONTRACT nvarchar(130) NULL,
      FME_PROJECT nvarchar(50) NULL,
      FME_PRIORITY nvarchar(30) NULL,
      FME_PROGRAMCODE nvarchar(20) NULL,
      FME_DRAW_NUM nvarchar(30) NULL,
      FME_DRAW_REV nvarchar(10) NULL,
      PLANNER nvarchar(12) NULL,
      FME_BUYER nvarchar(12) NULL,
      FME_INSPECTOR nvarchar(8) NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED datetime NULL,
      CUSTOMER_NUMBER nvarchar(30) NULL,
      SALES_ORDER_NUMBER nvarchar(20) NULL,
      SALES_ORDER_LINE_NUMBER nvarchar(10) NULL,
      DUE_DATE datetime NULL,
      FME_EXTENSION datetime NULL,
      SCHEDULE_STATUS nvarchar(10) NULL,
      CATEGORY nvarchar(30) NULL,
      OWNER nvarchar(8) NULL,
      PROCESSING_MTSN numeric(10,0) NOT NULL,
      PROCESSING_ATTACH_GRP numeric(10,0) NOT NULL,
      IS_PROCESSING_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_PROCESSING_ATTACH_REVISED nvarchar(1) NOT NULL,
      RISK_MTSN numeric(10,0) NULL,
      RISK_ATTACHMENT_GRP numeric(10,0) NOT NULL,
      RISK_ASSESSMENT_LEVEL nvarchar(20) NULL,
      RISK_COMPLETED nvarchar(1) NOT NULL,
      RISK_COMPLETED_BY nvarchar(8) NULL,
      IS_RISK_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_RISK_ATTACHMENT_REVISED nvarchar(1) NOT NULL,
      DATE_RISK_COMPLETED datetime NULL,
      TASK_PLAN_COMPLETE nvarchar(1) NOT NULL,
      APPROVAL_MTSN numeric(10,0) NULL,
      ATTACH_GRP_APPR numeric(10,0) NOT NULL,
      IS_APPROVAL_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_APPROVAL_ATTACHMENT_REVISED nvarchar(1) NOT NULL,
      FME_DOCUMENT_COMPLETED nvarchar(1) NOT NULL,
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
      FME_RECORD_PK numeric(10,0) NOT NULL,
      FME_RECORD_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT FME_RECORD_HIST_PK PRIMARY KEY (FME_RECORD_HIST_PK)
    );
    CREATE INDEX FME_RECORD_HIST001 ON dbo.FME_RECORD_HIST (  FMESN , REVISION, BUSINESS_UNIT );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
