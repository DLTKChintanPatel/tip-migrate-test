/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Create CA Notification Setup and populate G_NOTIFICATION_TEMPLATE defaults for CA
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190805f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from sysobjects where name = 'CA_TYPE_EXT')
    CREATE TABLE CA_TYPE_EXT (
	  CA_TYPE_PK numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  TYPE_CODE nvarchar(2) NOT NULL,
	  TYPE_REV numeric(10,0) NOT NULL,
	  USE_EMAIL_FOR_CA nvarchar(1) DEFAULT 'T',
	  NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default CA Escalation Template',
	  NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default CA Escalation Template',
	  NOTI_TEMPLT_REASSIGNED nvarchar(100) DEFAULT 'Default CA Notification Template'
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'CA_TYPE_EXT')
    ALTER TABLE CA_TYPE_EXT ADD CONSTRAINT CA_TYPE_EXT_PK PRIMARY KEY (CA_TYPE_PK);
	
  if Not exists (select * from sysobjects where name = 'CA_TYPE_EXT_HIST')
    CREATE TABLE CA_TYPE_EXT_HIST (
	  CA_TYPE_HIST_PK numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  TYPE_CODE nvarchar(2) NOT NULL,
	  TYPE_REV numeric(10,0) NOT NULL,
	  USE_EMAIL_FOR_CA nvarchar(1) DEFAULT 'T',
	  NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default CA Escalation Template',
	  NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default CA Escalation Template',
	  NOTI_TEMPLT_REASSIGNED nvarchar(100) DEFAULT 'Default CA Notification Template'
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'CA_TYPE_EXT_HIST')
    ALTER TABLE CA_TYPE_EXT_HIST ADD CONSTRAINT CA_TYPE_EXT_HIST_PK PRIMARY KEY (CA_TYPE_HIST_PK);
	
  if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default CA Notification Template' AND MODULE_TYPE = 'CA')
	INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT 'Default CA Notification Template',BUSINESS_UNIT,'CA','TIPQA Alert','SMTP_USERNAME','Corrective Action Default Notification CA Document &lt;CA Number&gt; at Status &lt;CA Status&gt; in Business Unit &lt;CORRECT.BUSINESS_UNIT&gt; was assigned to &lt;CORRECT.CA_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) on &lt;CORRECT.DATE_MODIFIED&gt;' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A'; 

  if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default CA Escalation Template' AND MODULE_TYPE = 'CA')
	INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT 'Default CA Escalation Template',BUSINESS_UNIT,'CA','TIPQA Alert','SMTP_USERNAME','Corrective &lt;CA Number&gt; Part Number &lt;Part Number&gt; in Business Unit &lt;CORRECT.BUSINESS_UNIT&gt; is assigned to &lt;CORRECT.CA_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) with action overdue and has been escalated.' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go