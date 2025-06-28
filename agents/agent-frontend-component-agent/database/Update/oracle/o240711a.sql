/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 07/11/2024
   versions: 10.18.3
      issue: 2157959
       desc: Inserting Default Notification Templates in G_NOTIFICATION_TEMPLATE table for all modules if it does not exist.
*/

SET DEFINE OFF;
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
  filename := 'o240711a';
  res := update_begin_step(filename, '10.18.3');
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
	  
	 
	  -- NC
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default NC Notification Template'', BUSINESS_UNIT, ''NC'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''NC document \&lt;NC Number\&gt; Quantity Nonconforming \&lt;NC_QTY_NC\&gt; at Status \&lt;NC Status\&gt; in Business Unit \&lt;NONCONFORM.BUSINESS_UNIT\&gt; was assigned to \&lt;NONCONFORM.NC_WHO_RESP\&gt; (\&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL\&gt;) by \&lt;NONCONFORM.WHO_MODIFIED\&gt; ( \&lt;WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL\&gt; ) on \&lt;NONCONFORM.DATE_MODIFIED\&gt; \&lt;WITH_COMMENTS\&gt;'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default NC Notification Template'' and MODULE_TYPE = ''NC'')';
	  
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default NC Escalation Template'', BUSINESS_UNIT, ''NC'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Nonconformance \&lt;NC Number\&gt; Part Number \&lt;Part Number\&gt; Quantity \&lt;NC_QTY_NC\&gt; is assigned to \&lt;NONCONFORM.NC_WHO_RESP\&gt; (\&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL\&gt;) with action overdue and has been escalated. Last Action \&lt;NONCONFORM.DATE_MODIFIED\&gt; Business Unit \&lt;NONCONFORM.BUSINESS_UNIT\&gt;. NC Summary: \&lt;NONCONFORM.NC_SUMMARY\&gt;'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default NC Escalation Template'' and MODULE_TYPE = ''NC'')';
	  
	 
	-- DM

	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default DM Notification Template'', BUSINESS_UNIT, ''DM'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Document Management Default Notification DM Document \&lt;DM_DOCUMENT.DMSN\&gt; at Status \&lt;DM Status\&gt; in Business Unit \&lt;DM_DOCUMENT.BUSINESS_UNIT\&gt; was assigned to \&lt;DM_DOCUMENT.WHO_RESP\&gt; (\&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL\&gt;) on \&lt;DM_DOCUMENT.DATE_MODIFIED\&gt;.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default DM Notification Template'' and MODULE_TYPE = ''DM'')';
	  
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default DM Escalation Template'', BUSINESS_UNIT, ''DM'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Document \&lt;DM_DOCUMENT.DMSN\&gt; Title \&lt;DM Title\&gt; Owner \&lt;DM_DOCUMENT.OWNER\&gt; (\&lt;DM_OWNER.FIRSTNAME_LASTNAME_EMAIL\&gt;) in Business Unit \&lt;DM_DOCUMENT.BUSINESS_UNIT\&gt; is assigned to \&lt;DM_DOCUMENT.DM_WHO_RESP\&gt; (\&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL\&gt;) with action overdue and has been escalated.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default DM Escalation Template'' and MODULE_TYPE = ''DM'')';
	  
	 
	-- CA
	
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT ''Default CA Notification Template'',BUSINESS_UNIT,''CA'',''TIPQA Alert'',''SMTP_USERNAME'',''Corrective Action Default Notification CA Document \&lt;CA Number\&gt; at Status \&lt;CA Status\&gt; in Business Unit \&lt;CORRECT.BUSINESS_UNIT\&gt; was assigned to \&lt;CORRECT.CA_WHO_RESP\&gt; (\&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL\&gt;) on \&lt;CORRECT.DATE_MODIFIED\&gt;'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CA Notification Template'' and MODULE_TYPE = ''CA'')';
	  
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT ''Default CA Escalation Template'',BUSINESS_UNIT,''CA'',''TIPQA Alert'',''SMTP_USERNAME'',''Corrective \&lt;CA Number\&gt; Part Number \&lt;Part Number\&gt; in Business Unit \&lt;CORRECT.BUSINESS_UNIT\&gt; is assigned to \&lt;CORRECT.CA_WHO_RESP\&gt; (\&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL\&gt;) with action overdue and has been escalated.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CA Escalation Template'' and MODULE_TYPE = ''CA'')';
	  

	-- AM
	
	Execute Immediate 
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default AM Notification Template'', BUSINESS_UNIT, ''AM'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Audit \&lt;Sequence Number\&gt; was assigned to \&lt;Assigned To\&gt; for completion on \&lt;Audit Due Date\&gt;. Status of audit is \&lt;Audit Status\&gt;.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default AM Notification Template'' and MODULE_TYPE = ''AM'')'; 


	-- SN
	
	Execute Immediate
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT ''Default SN Notification Template'', BUSINESS_UNIT, ''SN'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>The Following Configuration has been changed:</p><p>\&lt;Upper Level\&gt;</p><p><br></p><p>Lower level Part Numbers Added:</p><p>\&lt;Added Data\&gt;</p><p><br></p><p>Lower level Part Numbers Removed:</p><p>\&lt;Removed Data\&gt;</p><p><br></p><p>On: \&lt;Sysdate\&gt;</p><p>By: \&lt;Current User\&gt;</p>.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default SN Notification Template'' and MODULE_TYPE = ''SN'')';
	
	
	-- CH 
	
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CH Notification Template'', BUSINESS_UNIT, ''CH'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''Complaint Handling Default Notification CH Document \&lt;Ch Number\&gt; at Status \&lt;Ch Status\&gt; in Business Unit \&lt;CH IDENTIFICATION BUSINESS UNIT\&gt; was assigned to \&lt;CH_WHO_RESP\&gt; (\&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL\&gt;) on \&lt;CH_IDENTIFICATION.DATE_MODIFIED\&gt;.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CH Notification Template'' and MODULE_TYPE = ''CH'')';
	  
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CH Escalation Template'', BUSINESS_UNIT, ''CH'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''CH Document \&lt;CH_IDENTIFICATION.CANUMBER\&gt; Customer \&lt;CUSTOMER_NUMBER\&gt; in Business Unit \&lt;CH_IDENTIFICATION.BUSINESS_UNIT\&gt; is assigned to \&lt;CH_IDENTIFICATION.CH_WHO_RESP\&gt; (\&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL\&gt;) with action overdue and has been escalated.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CH Escalation Template'' and MODULE_TYPE = ''CH'')';
	  

	-- DASHBO
	
	Execute Immediate
      'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default High Alert Notification'', BUSINESS_UNIT, ''DASHBO'',''Trend <Trend Name> Has Reached or Exceeded the High Alert'', ''SMTP_USERNAME'', ''The email is being sent to let you know that the Dashboard Trend &lt;Trend Name&gt;, has reached or exceeded the high limit &lt;Limit&gt; with the Value of &lt;Value&gt;.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default High Alert Notification'' and MODULE_TYPE = ''DASHBO'')';
			
	Execute Immediate		
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default Low Alert Notification'', BUSINESS_UNIT, ''DASHBO'',''Trend <Trend Name> Has Reached or Gone Below the Low Alert'', ''SMTP_USERNAME'', ''The email is being sent to let you know that the Dashboard Trend &lt;Trend Name&gt;, has reached or gone below the low limit &lt;Limit&gt; with the Value of &lt;Value&gt;.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default Low Alert Notification'' and MODULE_TYPE = ''DASHBO'')';
	 
	-- APQ
	
	Execute Immediate
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default APQ Warn User Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert - APQ Escalation - Warn User'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;APQ Summary&gt;</span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default APQ Warn User Template'' and MODULE_TYPE = ''APQ'')';

	Execute Immediate
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default APQ Task Plan Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert - APQ Task Assignment'', ''SMTP_USERNAME'', ''<p>Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;<span style="font-size: 12px;">Who Modified&gt;</span> ( &lt;<span style="font-size: 12px;">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default APQ Task Plan Template'' and MODULE_TYPE = ''APQ'')';

	Execute Immediate
		'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default APQ Escalation Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert - APQ Escalation'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: </span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default APQ Escalation Template'' and MODULE_TYPE = ''APQ'')';

	Execute Immediate
	   'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default APQ Reassignment Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert - APQ Assignment'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style="font-size: 12px;"> was assigned to </span>&lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) <span style="font-size: 12px;"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;APQ Summary&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default APQ Reassignment Template'' and MODULE_TYPE = ''APQ'')';
	 
	Execute Immediate
	   'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default APQ Notification Template'', BUSINESS_UNIT, ''APQ'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>Advanced Product Quality APQ Document &lt;APQ Number&gt; at Status &lt;APQ Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;APQ Who Resp&gt; (&lt;APQ Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default APQ Notification Template'' and MODULE_TYPE = ''APQ'')';      
		
	 
	-- FME
	
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default FME Warn User Template'', BUSINESS_UNIT, ''FME'', ''TIPQA Alert - FME Escalation - Warn User'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;FME Summary&gt;</span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Warn User Template'' and MODULE_TYPE = ''FME'')';
	
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default FME Task Plan Template'', BUSINESS_UNIT, ''FME'', ''TIPQA Alert - FME Task Assignment'', ''SMTP_USERNAME'', ''<p>Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Item&gt; was assigned to &lt;Task Assigned To&gt; (&lt;Task Assigned To Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Task Plan Template'' and MODULE_TYPE = ''FME'')';

	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default FME Escalation Template'', BUSINESS_UNIT, ''FME'', ''TIPQA Alert - FME Escalation'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: </span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Escalation Template'' and MODULE_TYPE = ''FME'')';

	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default FME Reassignment Template'', BUSINESS_UNIT, ''FME'', ''TIPQA Alert - FME Assignment'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style="font-size: 12px;"> was assigned to </span>&lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) <span style="font-size: 12px;"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;FME Summary&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Reassignment Template'' and MODULE_TYPE = ''FME'')';
	 
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default FME Notification Template'', BUSINESS_UNIT, ''FME'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>Failure Mode and Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;FME Who Resp&gt; (&lt;FME Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default FME Notification Template'' and MODULE_TYPE = ''FME'')';      
	
	 
	-- RSK
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default RSK Warn User Template'', BUSINESS_UNIT, ''RSK'', ''TIPQA Alert - RSK Escalation - Warn User'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;RSK Summary&gt;</span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default RSK Warn User Template'' and MODULE_TYPE = ''RSK'')';

	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default RSK Task Plan Template'', BUSINESS_UNIT, ''RSK'', ''TIPQA Alert - RSK Task Assignment'', ''SMTP_USERNAME'', ''<p>Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Item&gt; was assigned to &lt;Task Assigned To&gt; (&lt;Task Assigned To Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default RSK Task Plan Template'' and MODULE_TYPE = ''RSK'')';

	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default RSK Escalation Template'', BUSINESS_UNIT, ''RSK'', ''TIPQA Alert - RSK Escalation'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: </span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default RSK Escalation Template'' and MODULE_TYPE = ''RSK'')';

	Execute Immediate
      'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default RSK Reassignment Template'', BUSINESS_UNIT, ''RSK'', ''TIPQA Alert - RSK Assignment'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style="font-size: 12px;"> was assigned to </span>&lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;) <span style="font-size: 12px;"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;RSK Summary&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default RSK Reassignment Template'' and MODULE_TYPE = ''RSK'')';
	  
    Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, 
	  FROM_EMAIL, CONTENT) SELECT ''Default RSK Notification Template'',
	  BUSINESS_UNIT, ''RSK'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Code&gt; was assigned to &lt;RSK Who Resp&gt; (&lt;RSK Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' 
	  FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default RSK Notification Template'' and MODULE_TYPE = ''RSK'')';
  

	
	-- Interface
	
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''DEFAULT Agent Error Notification'', BUSINESS_UNIT, ''INTERFACE'', ''Interface Profile: <INTERFACE_PROFILE> Agent <AGENT_NAME> Error Logged in Maintenance'', ''admin@tiptech.com'', ''<p>The following agent has logged an error in the Maintenance tab of the agent reported below: Interface Profile: &lt;INTERFACE_PROFILE&gt; Agent Name: &lt;AGENT_NAME&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''DEFAULT Agent Error Notification'' and MODULE_TYPE = ''INTERFACE'')';


	-- OPERATION_CODE
	
	Execute Immediate 
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Shop Floor Witness Notification'', BUSINESS_UNIT, ''OPERATION_CODE'', ''TIPQA Alert - Witness Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>'', ''SMTP_USERNAME'', ''<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Require a Witness to be performed for the Approval Group &lt;Approval Group&gt;</p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Shop Floor Witness Notification'' and MODULE_TYPE = ''OPERATION_CODE'')';

	Execute Immediate 
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Shop Floor Inspection Notification'', BUSINESS_UNIT, ''OPERATION_CODE'', ''TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code> Action Item <Action Item #>'', ''SMTP_USERNAME'', ''<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Require an Inspection to be performed for the Approval Group &lt;Approval Group&gt;</p>''  FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Shop Floor Inspection Notification'' and MODULE_TYPE = ''OPERATION_CODE'')';	
	
	
	-- SFE
	
	Execute Immediate 
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) 
	  SELECT ''SFE Action Item Notification'', BUSINESS_UNIT, ''SFE'', ''TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code>'', ''SMTP_USERNAME'', ''<p>Work Order &lt;Work Order&gt; Step &lt;Step Order&gt; Operation &lt;Operation Code&gt; for Part Number &lt;Part Number&gt; Action Item &lt;Action Item Number&gt; has been assigned to you for Action.
	  &lt;Action Item Summary&gt;</p>'' 
	  FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND 
	  BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''SFE Action Item Notification'' and MODULE_TYPE = ''SFE'')';
	 
	 
	-- CM
	
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CM Warn User Template'', BUSINESS_UNIT, ''CM'', ''TIPQA Alert - CM Escalation - Warn User'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt; assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;CM Summary&gt;</span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CM Warn User Template'' and MODULE_TYPE = ''CM'')';

	Execute Immediate
      'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CM Notification Template'', BUSINESS_UNIT, ''CM'', ''TIPQA Alert - CM Notification'', ''SMTP_USERNAME'', ''<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CM Notification Template'' and MODULE_TYPE = ''CM'')';


	Execute Immediate
      'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CM Task Plan Template'', BUSINESS_UNIT, ''CM'', ''TIPQA Alert - CM Task Assignment'', ''SMTP_USERNAME'', ''<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;<span style="font-size: 12px;">Who Modified&gt;</span> ( &lt;<span style="font-size: 12px;">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CM Task Plan Template'' and MODULE_TYPE = ''CM'')';

	Execute Immediate
      'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CM Escalation Template'', BUSINESS_UNIT, ''CM'', ''TIPQA Alert - CM Escalation'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt; assigned to </span>&lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; by </span>&lt;Who Modified&gt; (&lt;Who Modified Details&gt;)<span style="font-size: 12px;"> on &lt;Date Modified&gt; with action that is coming due.</span></p><p><br></p><p><span style="font-size: 12px;">Summary: </span></p><p><span style="font-size: 12px;">Date Action Due &lt;Date Due&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CM Escalation Template'' and MODULE_TYPE = ''CM'')';

	Execute Immediate
      'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default CM Reassignment Template'', BUSINESS_UNIT, ''CM'', ''TIPQA Alert - CM Assignment'', ''SMTP_USERNAME'', ''<p><span style="font-size: 12px;">Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit </span>&lt;Business Unit&gt;<span style="font-size: 12px;"> was assigned to </span>&lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) <span style="font-size: 12px;"> on </span>&lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;.</p><p><br></p><p><span style="font-size: 12px;">Summary: &lt;CM Summary&gt;</span></p><p><br></p><p><span style="font-size: 12px;">&lt;Record Link&gt;</span></p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default CM Reassignment Template'' and MODULE_TYPE = ''CM'')';


	-- GT
	
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT ''Default GT Notification Template'',BUSINESS_UNIT,''GT'',''TIPQA Alert'',''SMTP_USERNAME'',''GT Asset \&lt;ASSET_NUMBER\&gt; in Asset Type(\&lt;GT_TYPE\&gt;) and Stock Room Location (\&lt;STOCK_ROOM\&gt;) needs your action on one or more of the following: Calibration Due (\&lt;CALIBRATION_DUE_DATE\&gt;), Transaction Due (\&lt;TRANSACTION_DUE_DATE\&gt;) or Preventive Maintenance Due (\&lt;PM_DUE_DATE\&gt;) in Business Unit \&lt;BUSINESS_UNIT\&gt;'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default GT Notification Template'' and MODULE_TYPE = ''GT'')';
		
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT ''Default GT Escalation Template'',BUSINESS_UNIT,''GT'',''TIPQA Alert'',''SMTP_USERNAME'',''GT Asset \&lt;ASSET_NUMBER\&gt; in Asset Type(\&lt;GT_TYPE\&gt;) and Stock Room Location (\&lt;STOCK_ROOM\&gt;) has been escalated for one or more of the following: Calibration Due (\&lt;CALIBRATION_DUE_DATE\&gt;), Transaction Due (\&lt;TRANSACTION_DUE_DATE\&gt;) or Preventive Maintenance Due (\&lt;PM_DUE_DATE\&gt;) in Business Unit \&lt;BUSINESS_UNIT\&gt;'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default GT Escalation Template'' and MODULE_TYPE = ''GT'')';
		
	Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default GT Program Notification Template'', BUSINESS_UNIT, ''GT'', ''Asset Number <ASSET_NUMBER> has Been Checked out to Customer <CUSTOMER_NUMBER>'', ''SMTP_USERNAME'', ''<p>GT Asset &lt;ASSET_NUMBER&gt; in  Asset Type(&lt;GT_TYPE&gt;) and Stock Room Location (&lt;STOCK_ROOM&gt;) has Been Checked out to Customer (&lt;CUSTOMER_NUMBER&gt;).</p><p><br></p><p>Calibration Due (&lt;CALIBRATION_DUE_DATE&gt;), Transaction Due (&lt;TRANSACTION_DUE_DATE&gt;) or Preventive Maintenance Due (&lt;PM_DUE_DATE&gt;) in Business Unit &lt;BUSINESS_UNIT&gt;</p><p>&lt;CHECKED_OUT_BY&gt; &lt;CHECKED_OUT_BY.FIRSTNAME_LASTNAME_EMAIL&gt;</p>'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A'' AND BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default GT Program Notification Template'' AND MODULE_TYPE = ''GT'')';
	 
	
	  	  
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	
    end;
  End If;
END;
/
EXIT;