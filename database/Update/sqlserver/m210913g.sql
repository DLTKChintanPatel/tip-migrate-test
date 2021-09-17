/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-2291
       desc: New Table CM_TYPE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210913g'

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

	set @ex = dbo.tableExists('CM_TYPE_HIST');
	if @ex < 1
	begin
		CREATE TABLE CM_TYPE_HIST (
      [TYPE] nvarchar(4)  NOT NULL,
      TYPE_REV numeric(10,0) NOT NULL,
      TYPE_DESC nvarchar(30)  NULL,
	  CM_STYLE nvarchar(50) NOT NULL,
      TYPE_ORDER numeric(10,0) NULL,
      AUTO_ASSIGN_AUTHOR_WCL nvarchar(1) NOT NULL,
      AUTO_ASSIGN_AUTHOR_WA nvarchar(1) NOT NULL,
      RESTRICT_TASK_COMPLETION nvarchar(1)  NOT NULL,
      EDIT_TASK_PLAN_DATE_COMPLETE nvarchar(1)  NOT NULL,
      ACTIVATE_PARALLEL_EMAILS nvarchar(1)  NOT NULL,
	  DEFAULT_DATE_DUE numeric(10,0) NULL,
      LOGIN_APPR_WP_ASSIGNEE nvarchar(8)  NULL,
      LOGIN_APPR_WP_CC_EMAIL nvarchar(8)  NULL,
	  LOGIN_APPR_WP_PRI_INTER_CONT nvarchar(1)  NOT NULL,
	  LOGIN_APPR_WCL_ASSIGNEE nvarchar(8)  NULL,
      LOGIN_APPR_WCL_CC_EMAIL nvarchar(8)  NULL,
	  LOGIN_APPR_WCL_PRI_INTER_CONT nvarchar(1)  NOT NULL,
	  REQ_LINKED_CA_CLS_BEF_COMP_CM nvarchar(1) DEFAULT 'F'  NOT NULL,
	  TRANSFER_TEXT_GEN_CA nvarchar(1) DEFAULT 'T'  NOT NULL,
	  USE_CM_TYPE_TO_CA_TYPE_REL nvarchar(1) DEFAULT 'F' NOT NULL,
	  REQ_CATEGORY_CODE nvarchar(1) DEFAULT 'T' NOT NULL,
	  REQ_CHANGE_CLASSIFICATION nvarchar(1) DEFAULT 'T' NOT NULL,
	  REQ_CHANGE_DESC nvarchar(1) DEFAULT 'T'  NOT NULL,
	  REQ_CHANGE_EFFECTIVITY nvarchar(1) DEFAULT 'T'  NOT NULL,
	  REQ_CHANGE_PRIORITY nvarchar(1) DEFAULT 'T' NOT NULL,
	  REQ_DM_NUMBER nvarchar(1) DEFAULT 'T' NOT NULL,
	  REQ_REASON_FOR_CHANGE nvarchar(1) DEFAULT 'T' NOT NULL,
      ALW_VD_FROM_NEW nvarchar(1) DEFAULT 'T'  NOT NULL,
      ALW_VD_FROM_WP nvarchar(1) DEFAULT 'T' NOT NULL,
      ALW_VD_FROM_WA nvarchar(1) DEFAULT 'T' NOT NULL,
      ALW_VD_FROM_WCL nvarchar(1) DEFAULT 'T' NOT NULL,
      ALW_VD_FROM_CLS nvarchar(1) DEFAULT 'T' NOT NULL,
      RESTRICT_CLS nvarchar(1) DEFAULT 'F' NOT NULL,
      ALW_RVRS_FROM_CLS nvarchar(1) DEFAULT 'F' NOT NULL,
      RVRS_CMNT_PRMPT nvarchar(1) DEFAULT 'F'  NOT NULL,
      FORCE_REVERSE_COMMENT nvarchar(1) DEFAULT 'F' NOT NULL,
      REAS_CMNT_PRMPT nvarchar(1)  NULL,
      FORCE_REASSIGN_COMMENT nvarchar(1) DEFAULT 'F'  NOT NULL,
      RESET_ESC_IF_REASSIGN nvarchar(1) DEFAULT 'T' NOT NULL,
      LIMIT_REASSIGN_TO_AUTHOR nvarchar(1) DEFAULT 'F' NOT NULL,
      ESC_NOTIFY_NEW numeric(5,0) NULL,
	  ESC_NOTIFY_WP numeric(5,0) NULL,
	  ESC_NOTIFY_WA numeric(5,0) NULL,
	  ESC_NOTIFY_WCL numeric(5,0) NULL,
	  NOTIFI_TEMPLT_WARN_USER nvarchar(100) NULL,
      ESC_OVERDUE_NEW numeric(5,0) NULL,
      ESC_OVERDUE_WP numeric(5,0) NULL,
      ESC_OVERDUE_WA numeric(5,0) NULL,
      ESC_OVERDUE_WCL numeric(5,0) NULL,
      NOTIFI_TEMPLT_ESCALATION nvarchar(100) NULL,
      REQ_TASK_ACTION_DUE_DATE nvarchar(1) NOT NULL,
      SEND_TASK_EMAIL_ASSIGNED nvarchar(1) NOT NULL,
      SEND_TASK_EMAIL_PRIOR nvarchar(1) NOT NULL,
      NOTIFI_TEMPLT_TASK_COMPLETED nvarchar(100) NULL,
	  NOTIFI_TEMPLT_REASSIGNED nvarchar(100) NULL,
      SEND_EMAIL_REASSIGNED nvarchar(1) NOT NULL,
      COMMENTS_MTSN numeric(10,0) NULL,
      ATTACHMENT_GRP numeric(10,0) NOT NULL,
	  FORCE_CM_SUMMARY nvarchar(1)  NOT NULL,
	  LOCK_SUPPLIER_FLD nvarchar(1)   NOT NULL,
	  LOCK_PN_FLD nvarchar(1)   NOT NULL,
	  LOCK_CONTRACT_FLD nvarchar(1)   NOT NULL,
	  LOCK_PROJECT_FLD nvarchar(1)   NOT NULL,
	  LOCK_PO_FLD nvarchar(1)   NOT NULL,
	  LOCK_PLANNER_FLD nvarchar(1)   NOT NULL,
	  LOCK_PROGRAM_FLD nvarchar(1)   NOT NULL,
	  LOCK_CUSTOMER_NUMBER nvarchar(1)   NOT NULL,
	  LOCK_PO_LINE_FLD nvarchar(1)   NOT NULL,
	  LOCK_SITE_CODE nvarchar(1)   NOT NULL,
	  LOCK_BUYER_FLD nvarchar(1)   NOT NULL,		
	  PO_NUMBER_VALIDATE nvarchar(1)   NOT NULL,
	  SN_VALIDATE nvarchar(1)   NOT NULL,
	  PN_VALIDATE nvarchar(1)   NOT NULL,
	  CONTRACT_VALIDATE nvarchar(1)   NOT NULL,
	  PROJECT_VALIDATE nvarchar(1)   NOT NULL,
	  CUSTOMER_NUMBER_VALIDATE nvarchar(1)   NOT NULL,
	  PROGRAM_VALIDATE nvarchar(1)   NOT NULL,
	  OWNER_VALIDATE nvarchar(1)   NOT NULL,
      BUSINESS_UNIT nvarchar(3)   NOT NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED DATE NULL,
      CM_TYPE_PK numeric(10,0) NOT NULL,
	  CM_TYPE_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT CM_TYPE_HIST_PK PRIMARY KEY (CM_TYPE_HIST_PK)
    );
    CREATE UNIQUE INDEX CM_TYPE_HIST001 ON CM_TYPE_HIST (  [TYPE] , TYPE_REV, BUSINESS_UNIT );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go