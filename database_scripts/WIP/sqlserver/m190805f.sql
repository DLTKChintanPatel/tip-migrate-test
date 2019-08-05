SELECT DISTINCT(BUSINESS_UNIT) INTO #BusinessUnitList FROM G_BUSINESS_UNIT;
WHILE (SELECT Count(*) FROM #BusinessUnitList) > 0
BEGIN
    DECLARE @BusinessUnit NVARCHAR(3);
    SELECT @BusinessUnit = MAX(BUSINESS_UNIT) FROM #BusinessUnitList;
    
    INSERT INTO dbo.G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)
        VALUES ('Default DM Notification Template',@BusinessUnit,'DM','TIPQA Alert','SMTP_USERNAME','Document Management Default Notification DM Document &lt;DM_DOCUMENT.DMSN&gt; at Status &lt;DM Status&gt; in Business Unit &lt;DM_DOCUMENT.BUSINESS_UNIT&gt; was assigned to &lt;DM_DOCUMENT.WHO_RESP&gt; (&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) on &lt;DM_DOCUMENT.DATE_MODIFIED&gt;.');
    INSERT INTO dbo.G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)
        VALUES ('Default DM Escalation Template',@BusinessUnit,'DM','TIPQA Alert','SMTP_USERNAME','Document &lt;DM_DOCUMENT.DMSN&gt; Title &lt;DM Title&gt; Owner &lt;DM_DOCUMENT.OWNER&gt; (&lt;DM_OWNER.FIRSTNAME_LASTNAME_EMAIL&gt;) in Business Unit &lt;DM_DOCUMENT.BUSINESS_UNIT&gt; is assigned to &lt;DM_DOCUMENT.DM_WHO_RESP&gt; (&lt;DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) with action overdue and has been escalated.');
    
    DELETE FROM #BusinessUnitList WHERE BUSINESS_UNIT = @BusinessUnit;
END
DROP TABLE #BusinessUnitList
