/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 
   versions: 10.0.0.16
      issue: TWJ-5822
       desc: New process Table CM_RECORD_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200923a'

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

	set @ex = dbo.tableExists('CM_RECORD_HIST');
	if @ex < 1
	begin
		CREATE TABLE CM_RECORD_HIST (
      CMSN numeric(10,0) NOT NULL,
      CMNUMBER nvarchar(10) NOT NULL,
      CM_STATUS nvarchar(3) NULL,
      CM_WHO_RESP nvarchar(10) NULL,
      CM_DEPT_RESP nvarchar(20) NULL,
      CM_TYPE nvarchar(2) NULL,
      TYPE_REV numeric(10,0) NULL,
      CM_REV nvarchar(2) NULL,
      CM_SUMMARY nvarchar(255) NULL,
      CM_PO nvarchar(20) NULL,
      CM_LN numeric(10,0) NULL,
      RELEASE_NUM numeric(10,0) NULL,
      CM_SUP_PN nvarchar(50) NULL,
      CM_SUPPLIER nvarchar(30) NULL,
      SITE_CODE nvarchar(15) NULL,
      CM_DATE_CREAT datetime NULL,
      MFG_PART_NUMBER nvarchar(50) NULL,
      CM_PN nvarchar(50) NULL,
      CM_PN_REV nvarchar(20) NULL,
      CM_COMMODITY nvarchar(81) NULL,
      CM_MODEL_NUMBER nvarchar(50) NULL,
      CM_PART_CRITICALITY nvarchar(15) NULL,
      CM_MSL_LEVEL nvarchar(2) NULL,
      PRODUCT_GROUP nvarchar(16) NULL,
      PRODUCT_SUBGROUP nvarchar(10) NULL,
      ALTERNATE nvarchar(50) NULL,
      CM_CONTRACT nvarchar(130) NULL,
      CM_PROJECT nvarchar(50) NULL,
      CM_PRIORITY nvarchar(30) NULL,
      CM_PROGRAMCODE nvarchar(20) NULL,
      CM_DRAW_NUM nvarchar(30) NULL,
      CM_DRAW_REV nvarchar(10) NULL,
      PLANNER nvarchar(12) NULL,
      CM_BUYER nvarchar(12) NULL,
      CM_INSPECTOR nvarchar(8) NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED datetime NULL,
      CUSTOMER_NUMBER nvarchar(30) NULL,
      PLAN_NUMBER numeric(10,0) NULL,
      PLAN_REVISION numeric(10,0) NULL,
      REF_DOC_MODULE_CODE nvarchar(3) NULL,
      REF_DOC_SEQUENCE numeric(10,0) NULL,
      REF_DOC_REV numeric(10,0) NULL, 
      SALES_ORDER_NUMBER nvarchar(20) NULL,
      SALES_ORDER_LINE_NUMBER nvarchar(10) NULL,
      DUE_DATE datetime NULL,
      CM_EXTENSION datetime NULL,
      CATEGORY nvarchar(30) NULL,
      CHANGE_PRIORITY nvarchar(30) NULL,
      CHANGE_DESC_MTSN numeric(10,0) NOT NULL,
      CHANGE_DESC_ATTACH_GRP numeric(10,0) NOT NULL,
      IS_CHANGE_DESC_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_CHANGE_DESC_ATTACH_REVISED nvarchar(1) NOT NULL,
      OWNER nvarchar(8) NULL,
      PROCESSING_MTSN numeric(10,0) NOT NULL,
      PROCESSING_ATTACH_GRP numeric(10,0) NOT NULL,
      IS_PROCESSING_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_PROCESSING_ATTACH_REVISED nvarchar(1) NOT NULL,
      REASON_CHANGE_MTSN numeric(10,0) NULL,
      REASON_CHANGE_ATTACH_GRP numeric(10,0) NOT NULL,
      IS_REAS_CHNG_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_REAS_CHNG_ATTACH_REVISED nvarchar(1) NOT NULL,
      CHANGE_CLASSIFICATION nvarchar(30) NULL,
      CHANGE_DISPOSITION nvarchar(30) NULL,
      DM_NUM numeric(10,0) NULL,
      NC_NUM nvarchar(10) NOT NULL,
      CH_NUM nvarchar(10) NOT NULL,
      CA_NUM nvarchar(10) NOT NULL,
      CM_NUM nvarchar(10) NOT NULL,
      TASK_PLAN_COMPLETE nvarchar(1) NOT NULL,
      APPROVAL_MTSN numeric(10,0) NULL,
      ATTACH_GRP_APPR numeric(10,0) NOT NULL,
      IS_APPROVAL_TEXT_REVISED nvarchar(1) NOT NULL,
      IS_APPROVAL_ATTACHMENT_REVISED nvarchar(1) NOT NULL,
      CM_DOCUMENT_COMPLETED nvarchar(1) NOT NULL,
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
      CM_RECORD_PK numeric(10,0) NOT NULL,
      CM_RECORD_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT CM_RECORD_HIST_PK PRIMARY KEY (CM_RECORD_HIST_PK)
    );
	CREATE INDEX CM_RECORD_HIST001 ON dbo.CM_RECORD_HIST (  CMSN , REVISION, BUSINESS_UNIT );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go