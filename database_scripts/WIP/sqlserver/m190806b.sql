SELECT DISTINCT(BUSINESS_UNIT) INTO #BusinessUnitList FROM G_BUSINESS_UNIT;
WHILE (SELECT Count(*) FROM #BusinessUnitList) > 0
BEGIN
	DECLARE @BusinessUnit NVARCHAR(3);
	SELECT @BusinessUnit = MAX(BUSINESS_UNIT) FROM #BusinessUnitList;
	
	INSERT INTO dbo.G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)
		VALUES ('Default NC Notification Template',@BusinessUnit,'NC','TIPQA Alert','SMTP_USERNAME','NC document &lt;NC Number&gt; Quantity Nonconforming &lt;NC_QTY_NC&gt; at Status &lt;NC Status&gt; in Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt; was assigned to &lt;NONCONFORM.NC_WHO_RESP&gt; (&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) by &lt;NONCONFORM.WHO_MODIFIED&gt; ( &lt;WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL&gt; ) on &lt;NONCONFORM.DATE_MODIFIED&gt; &lt;WITH_COMMENTS&gt;');

	INSERT INTO dbo.G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)
		VALUES ('Default NC Escalation Template',@BusinessUnit,'NC','TIPQA Alert','SMTP_USERNAME','Nonconformance &lt;NC Number&gt; Part Number &lt;Part Number&gt; Quantity &lt;NC_QTY_NC&gt; is assigned to &lt;NONCONFORM.NC_WHO_RESP&gt; (&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL&gt;) with action overdue and has been escalated. Last Action &lt;NONCONFORM.DATE_MODIFIED&gt; Business Unit &lt;NONCONFORM.BUSINESS_UNIT&gt;. NC Summary: &lt;NONCONFORM.NC_SUMMARY&gt;');
	
	DELETE FROM #BusinessUnitList WHERE BUSINESS_UNIT = @BusinessUnit;
END

DROP TABLE #BusinessUnitList;