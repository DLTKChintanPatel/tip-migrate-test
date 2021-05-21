/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 05/13/2021
   versions: WEB
      issue:
       desc: Create RSK_TYPE_EXT and RSK_TYPE_EXT_HIST
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210519c'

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
  if Not exists (select * from sysobjects where name = 'RSK_TYPE_EXT')
    CREATE TABLE RSK_TYPE_EXT (
	RSK_TYPE_PK numeric(10, 0) NOT NULL,
	BUSINESS_UNIT nvarchar(3) NOT NULL,
	TYPE_CODE nvarchar(2) NOT NULL,
	TYPE_REV numeric(10, 0) NOT NULL,
	USE_EMAIL_FOR_RSK nvarchar(1) NULL,
	NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	NOTI_TEMPLT_REASSIGNED nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	REQ_TASK_ACTION_DUE_DATE nvarchar(1) NOT NULL,
	STATUS_FOR_TASK_EMAIL nvarchar(1) NOT NULL,
	SEND_TASK_EMAIL_ASSIGNED nvarchar(1) NOT NULL,
	SEND_TASK_EMAIL_APPROVED nvarchar(1) NOT NULL,
	SEND_TASK_EMAIL_PRIOR nvarchar(1) NOT NULL,
	NOTI_TEMPLT_ASSIGNED nvarchar(100) NULL,
	OWNER_VALIDATE nvarchar(1) NOT NULL,
	DFLT_EFFECTIVENESS_DAYS numeric(10, 0) NULL,
	USE_DATE_EFFECTIVENSS_DUE nvarchar(1) NULL,
	REQ_APPR_REJECT_COMMENT nvarchar(1) NULL,
	REQ_APPR_REJECT_REASON nvarchar(1) NULL,
	EDIT_OWNER_WO_REVERSE nvarchar(1) NOT NULL,
	DISCREPANCY_DESC nvarchar(40) NULL,
	DISCREPANCY_DESC_TABLE nvarchar(40) NULL,
	FOLLOW_UP_DESC nvarchar(40) NULL,
	FOLLOW_UP_DESC_TABLE nvarchar(40) NULL

	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'RSK_TYPE_EXT')
    ALTER TABLE RSK_TYPE_EXT ADD CONSTRAINT RSK_TYPE_EXT_PK PRIMARY KEY (RSK_TYPE_PK);

  if Not exists (select * from sysobjects where name = 'RSK_TYPE_EXT_HIST')
    CREATE TABLE RSK_TYPE_EXT_HIST (
	RSK_TYPE_HIST_PK numeric(10, 0) NOT NULL,
	BUSINESS_UNIT nvarchar(3) NOT NULL,
	TYPE_CODE nvarchar(2) NOT NULL,
	TYPE_REV numeric(10, 0) NOT NULL,
	USE_EMAIL_FOR_RSK nvarchar(1) NULL,
	NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	NOTI_TEMPLT_REASSIGNED nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	REQ_TASK_ACTION_DUE_DATE nvarchar(1) NOT NULL,
	STATUS_FOR_TASK_EMAIL nvarchar(1) NOT NULL,
	SEND_TASK_EMAIL_ASSIGNED nvarchar(1) NOT NULL,
	SEND_TASK_EMAIL_APPROVED nvarchar(1) NOT NULL,
	SEND_TASK_EMAIL_PRIOR nvarchar(1) NOT NULL,
	NOTI_TEMPLT_ASSIGNED nvarchar(100) NULL,
	OWNER_VALIDATE nvarchar(1) NOT NULL,
	DFLT_EFFECTIVENESS_DAYS numeric(10, 0) NULL,
	USE_DATE_EFFECTIVENSS_DUE nvarchar(1) NULL,
	REQ_APPR_REJECT_COMMENT nvarchar(1) NULL,
	REQ_APPR_REJECT_REASON nvarchar(1) NULL,
	EDIT_OWNER_WO_REVERSE nvarchar(1) NOT NULL,
	DISCREPANCY_DESC nvarchar(40) NULL,
	DISCREPANCY_DESC_TABLE nvarchar(40) NULL,
	FOLLOW_UP_DESC nvarchar(40) NULL,
	FOLLOW_UP_DESC_TABLE nvarchar(40) NULL
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'RSK_TYPE_EXT_HIST')
    ALTER TABLE RSK_TYPE_EXT_HIST ADD CONSTRAINT RSK_TYPE_EXT_HIST_PK PRIMARY KEY (RSK_TYPE_HIST_PK);

  if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default RSK Notification Template' AND MODULE_TYPE = 'RSK')
	INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT 'Default RSK Notification Template',BUSINESS_UNIT,'RSK','TIPQA Alert','SMTP_USERNAME','Risk Management  Default Notification RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;RSK.BUSINESS_UNIT&gt; was assigned to &lt;RSK.RSK_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) on &lt;RSK.DATE_MODIFIED&gt;' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

  if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default RSK Escalation Template' AND MODULE_TYPE = 'RSK')
	INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT 'Default RSK Escalation Template',BUSINESS_UNIT,'RSK','TIPQA Alert','SMTP_USERNAME','Rsk &lt;CA Number&gt; Part Number &lt;Part Number&gt; in Business Unit &lt;RSK.BUSINESS_UNIT&gt; is assigned to &lt;RSK.RSK_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) with action overdue and has been escalated.' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go