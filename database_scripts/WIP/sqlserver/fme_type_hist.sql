/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/17/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: New Table FME_TYPE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_type_hist'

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

	set @ex = dbo.tableExists('APQ_TYPE_HIST');
	if @ex < 1
	begin
		CREATE TABLE APQ_TYPE_HIST (
      [TYPE] nvarchar(2)  NOT NULL,
      TYPE_REV numeric(10,0) NOT NULL,
      TYPE_DESC nvarchar(30)  NULL,
--       APPROVE_ASSIGNMNT nvarchar(8)  NULL,
--       WAIT_CLS_ASSIGNMNT nvarchar(8)  NULL,
      ALW_VD_FROM_NEW nvarchar(1)  NOT NULL,
      ALW_VD_FROM_WP nvarchar(1)  NOT NULL,
      ALW_VD_FROM_WA nvarchar(1)  NOT NULL,
      ALW_VD_FROM_WCL nvarchar(1)  NOT NULL,
      ALW_VD_FROM_CLS nvarchar(1)  NOT NULL,
      RESTRICT_TASK_COMPLETION nvarchar(1)  NOT NULL,
      EDIT_TASK_PLAN_DATE_COMPLETE nvarchar(1)  NOT NULL,
      ACTIVATE_PARALLEL_EMAILS nvarchar(1)  NOT NULL,
      RESTRICT_CLS nvarchar(1)  NOT NULL,
      ALW_RVRS_FROM_CLS nvarchar(1)  NOT NULL,
      RVRS_CMNT_PRMPT nvarchar(1)  NOT NULL,
      FORCE_REVERSE_COMMENT nvarchar(1)  NOT NULL,
      REAS_CMNT_PRMPT nvarchar(1)  NULL,
      FORCE_REASSIGN_COMMENT nvarchar(1)  NOT NULL,
      RESET_ESC_IF_REASSIGN nvarchar(1)  NOT NULL,
      LIMIT_REASSIGN_TO_AUTHOR nvarchar(1)  NOT NULL,
      SEND_EMAIL_REASSIGNED nvarchar(1) NOT NULL,
      NOTIFI_TEMPLT_REASSIGNED nvarchar(100) NULL,
      ESC_NOTIFY_NEW numeric(5,0) NULL,
      ESC_OVERDUE_NEW numeric(5,0) NULL,
      ESC_NOTIFY_WP numeric(5,0) NULL,
      ESC_OVERDUE_WP numeric(5,0) NULL,
      ESC_NOTIFY_WA numeric(5,0) NULL,
      ESC_OVERDUE_WA numeric(5,0) NULL,
      ESC_NOTIFY_WCL numeric(5,0) NULL,
      ESC_OVERDUE_WCL numeric(5,0) NULL,
      NOTIFI_TEMPLT_WARN_USER nvarchar(100) NULL,
      NOTIFI_TEMPLT_ESCALATION nvarchar(100) NULL,
      REQ_TASK_ACTION_DUE_DATE nvarchar(1) NOT NULL,
      SEND_TASK_EMAIL_ASSIGNED nvarchar(1) NOT NULL,
      SEND_TASK_EMAIL_PRIOR nvarchar(1) NOT NULL,
      NOTIFI_TEMPLT_TASK_COMPLETED nvarchar(100) NULL,
      COMMENTS_MTSN numeric(10,0) NULL,
      ATTACHMENT_GRP numeric(10,0) NOT NULL,
      FORCE_APQ_SUMMARY nvarchar(1)  NOT NULL,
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
      BUSINESS_UNIT nvarchar(1)  NOT NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED datetime NULL,
      TYPE_ORDER numeric(10,0) NULL,
      AUTO_ASSIGN_AUTHOR_WCL nvarchar(1) NOT NULL,
      AUTO_ASSIGN_AUTHOR_WA nvarchar(1) NOT NULL,
      USE_EMAIL_FOR_FME nvarchar(1) NOT NULL,
      RISK_PRIORITY_MED_THRES numeric(10, 0) NULL,
      RISK_PRIORITY_HIGH_THRES numeric(10, 0) NULL,
      RISK_PRIORITY_EXTR_THRES numeric(10, 0) NULL,
      RISK_PRIORITY_LOW_COLOR nvarchar(7) NULL,
      RISK_PRIORITY_MED_COLOR nvarchar(7) NULL,
      RISK_PRIORITY_HIGH_COLOR nvarchar(7) NULL,
      RISK_PRIORITY_EXTR_COLOR nvarchar(7) NULL,
      RISK_PRIORITY_LOW_CA_REQ nvarchar(1) NOT NULL DEFAULT 'F',
      RISK_PRIORITY_MED_CA_REQ nvarchar(1) NOT NULL DEFAULT 'F',
      RISK_PRIORITY_HIGH_CA_REQ nvarchar(1) NOT NULL DEFAULT 'T',
      RISK_PRIORITY_EXTR_CA_REQ nvarchar(1) NOT NULL DEFAULT 'T',
      LIMIT_TASK_PLAN_COMPLETE nvarchar(1) NOT NULL DEFAULT 'N',
      SPECIFIED_RPN numeric(10, 0) NOT NULL DEFAULT 0,
      REQ_ALL_LINKED_CA_CLS nvarchar(1) NOT NULL DEFAULT 'F',
      ALW_TASK_PLAN_COMPLETE_WO_CA nvarchar(1) NOT NULL DEFAULT 'N',
      TRANSFER_TEXT_FOR_CA nvarchar(1) NOT NULL DEFAULT 'T',
      USE_FME_TYPE_TO_CA_TYPE_REL nvarchar(1) NOT NULL DEFAULT 'F',
      DETECTION_CONTROL_VAL nvarchar(1) NOT NULL DEFAULT 'O',
      PREVENTION_CONTROL_VAL nvarchar(1) NOT NULL DEFAULT 'O',
      FAILURE_MODE_VAL nvarchar(1) NOT NULL DEFAULT 'O',
      APQ_TYPE_PK numeric(10,0) NOT NULL,
      APQ_TYPE_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT APQ_TYPE_HIST_PK PRIMARY KEY (APQ_TYPE_HIST_PK)
    );
    CREATE UNIQUE INDEX APQ_TYPE_HIST001 ON APQ_TYPE_HIST (  [TYPE], TYPE_REV , BUSINESS_UNIT );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go