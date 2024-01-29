/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan P
       date: 02/20/2020
      issue: 39315
       desc: add table GT_TYPE and GT_TYPE_EXT for GT email notification, insert defaul GT notification and Escalation template and Insert motofocation template in menu item access. 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200220a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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

	if Not exists (select * from sysobjects where name = 'GT_TYPE_EXT')
	  CREATE TABLE GT_TYPE_EXT (
		  GT_TYPE_PK numeric(10,0) NOT NULL,
		  BUSINESS_UNIT nvarchar(3) NOT NULL,
		  GTYPE nvarchar(4) NOT NULL,
		  TYPE_REV numeric(10,0) NOT NULL,
		  NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default GT Escalation Template',
		  NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default GT Notification Template',
	  );

	if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'GT_TYPE_EXT')
	  ALTER TABLE GT_TYPE_EXT ADD CONSTRAINT GT_TYPE_EXT_PK PRIMARY KEY (GT_TYPE_PK);
	
	if Not exists (select * from sysobjects where name = 'GT_TYPE_EXT_HIST')
	  CREATE TABLE GT_TYPE_EXT_HIST (
		GT_TYPE_HIST_PK numeric(10,0) NOT NULL,
		BUSINESS_UNIT nvarchar(3) NOT NULL,
		GTYPE nvarchar(4) NOT NULL,
		TYPE_REV numeric(10,0) NOT NULL,
		NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default GT Escalation Template',
		NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default GT Notification Template',
	  );

	if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'GT_TYPE_EXT_HIST')
	  ALTER TABLE GT_TYPE_EXT_HIST ADD CONSTRAINT GT_TYPE_EXT_HIST_PK PRIMARY KEY (GT_TYPE_HIST_PK);

    if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default GT Notification Template' AND MODULE_TYPE = 'GT')
	  INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT 'Default GT Notification Template',BUSINESS_UNIT,'GT','TIPQA Alert','SMTP_USERNAME','GT Asset &lt;ASSET_NUMBER&gt; in Asset Type(&lt;GT_TYPE&gt;) and Stock Room Location (&lt;STOCK_ROOM&gt;) needs your action on one or more of the following: Calibration Due (&lt;CALIBRATION_DUE_DATE&gt;), Transaction Due (&lt;TRANSACTION_DUE_DATE&gt;) or Preventive Maintenance Due (&lt;PM_DUE_DATE&gt;) in Business Unit &lt;BUSINESS_UNIT&gt;' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

	if Not exists (select * from G_NOTIFICATION_TEMPLATE where DESCRIPTION = 'Default GT Escalation Template' AND MODULE_TYPE = 'GT')
	  INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT 'Default GT Escalation Template',BUSINESS_UNIT,'GT','TIPQA Alert','SMTP_USERNAME','GT Asset &lt;ASSET_NUMBER&gt; in Asset Type(&lt;GT_TYPE&gt;) and Stock Room Location (&lt;STOCK_ROOM&gt;) has been escalated for one or more of the following: Calibration Due (&lt;CALIBRATION_DUE_DATE&gt;), Transaction Due (&lt;TRANSACTION_DUE_DATE&gt;) or Preventive Maintenance Due (&lt;PM_DUE_DATE&gt;) in Business Unit &lt;BUSINESS_UNIT&gt;' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';
	
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 1069)
	  INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1069, 'GT', 99, 475, 'F', 'frmNotificationTemplate', 'NOTIFICATION_TEMPLATE'); 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go




	
	