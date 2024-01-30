/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan P
       date: 02/20/2020
      issue: 39315
       desc: add table GT_TYPE and GT_TYPE_EXT  for GT email notification, insert defaul GT notification and Escalation template and Insert motofocation template in menu item access. 
*/

SET DEFINE OFF;
set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o200220a';
  res := update_begin_step(filename, '10.0.0.10');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  Begin
		execute immediate
		'CREATE TABLE GT_TYPE_EXT (
			GT_TYPE_PK number(10,0) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			GTYPE varchar2(4 char) NOT NULL,
			TYPE_REV number(10,0) NOT NULL,
			NOTI_TEMPLT_ESCALATION varchar2(100 char) DEFAULT ''Default GT Escalation Template'',
			NOTI_TEMPLT_WARN_USER varchar2(100 char) DEFAULT ''Default GT Notification Template''
		)';
		
		execute immediate
		'ALTER TABLE GT_TYPE_EXT ADD CONSTRAINT GT_TYPE_EXT_PK PRIMARY KEY (GT_TYPE_PK)';
	  EXCEPTION
	    WHEN already_exists THEN
		  NULL; 
	  end;
	  
	  Begin
		execute immediate 
		'CREATE TABLE GT_TYPE_EXT_HIST (
			GT_TYPE_HIST_PK number(10,0) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			GTYPE varchar2(4 char) NOT NULL,
			TYPE_REV number(10,0) NOT NULL,
			NOTI_TEMPLT_ESCALATION varchar2(100 char) DEFAULT ''Default GT Escalation Template'',
			NOTI_TEMPLT_WARN_USER varchar2(100 char) DEFAULT ''Default GT Notification Template''
		)';
		
		execute immediate
		'ALTER TABLE GT_TYPE_EXT_HIST ADD CONSTRAINT GT_TYPE_EXT_HIST_PK PRIMARY KEY (GT_TYPE_HIST_PK)';
	  EXCEPTION
	    WHEN already_exists THEN
		  NULL; 
	  end;
		
		execute immediate
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT ''Default GT Notification Template'',BUSINESS_UNIT,''GT'',''TIPQA Alert'',''SMTP_USERNAME'',''GT Asset \&lt;ASSET_NUMBER\&gt; in Asset Type(\&lt;GT_TYPE\&gt;) and Stock Room Location (\&lt;STOCK_ROOM\&gt;) needs your action on one or more of the following: Calibration Due (\&lt;CALIBRATION_DUE_DATE\&gt;), Transaction Due (\&lt;TRANSACTION_DUE_DATE\&gt;) or Preventive Maintenance Due (\&lt;PM_DUE_DATE\&gt;) in Business Unit \&lt;BUSINESS_UNIT\&gt;'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A''';
		execute immediate
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT ''Default GT Escalation Template'',BUSINESS_UNIT,''GT'',''TIPQA Alert'',''SMTP_USERNAME'',''GT Asset \&lt;ASSET_NUMBER\&gt; in Asset Type(\&lt;GT_TYPE\&gt;) and Stock Room Location (\&lt;STOCK_ROOM\&gt;) has been escalated for one or more of the following: Calibration Due (\&lt;CALIBRATION_DUE_DATE\&gt;), Transaction Due (\&lt;TRANSACTION_DUE_DATE\&gt;) or Preventive Maintenance Due (\&lt;PM_DUE_DATE\&gt;) in Business Unit \&lt;BUSINESS_UNIT\&gt;'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A''';
		execute immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1069, ''GT'', 99, 475, ''F'', ''frmNotificationTemplate'', ''NOTIFICATION_TEMPLATE'')'; 

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
	
Exit;