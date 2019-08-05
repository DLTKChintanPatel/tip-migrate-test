SELECT DISTINCT(BUSINESS_UNIT) INTO #BusinessUnitList FROM G_BUSINESS_UNIT;
WHILE (SELECT Count(*) FROM #BusinessUnitList) > 0
BEGIN
    DECLARE @BusinessUnit NVARCHAR(3);
    SELECT @BusinessUnit = MAX(BUSINESS_UNIT) FROM #BusinessUnitList;
    
    INSERT INTO dbo.G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)
        VALUES ('Default CH Notification Template',@BusinessUnit,'CH','TIPQA Alert','SMTP_USERNAME','Complaint Handling Default Notification CH Document &lt;Ch Number&gt; at Status &lt;Ch Status&gt; in Business Unit &lt;CH IDENTIFICATION BUSINESS UNIT&gt; was assigned to &lt;CH_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) on &lt;CH_IDENTIFICATION.DATE_MODIFIED&gt;.');

    INSERT INTO dbo.G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)
        VALUES ('Default CH Escalation Template',@BusinessUnit,'CH','TIPQA Alert','SMTP_USERNAME','CH Document &lt;CH_IDENTIFICATION.CANUMBER&gt; Customer &lt;CUSTOMER_NUMBER&gt; in Business Unit &lt;CH_IDENTIFICATION.BUSINESS_UNIT&gt; is assigned to &lt;CH_IDENTIFICATION.CH_WHO_RESP&gt; (&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL&gt;) with action overdue and has been escelated.');
    
    DELETE FROM #BusinessUnitList WHERE BUSINESS_UNIT = @BusinessUnit;
END

DROP TABLE #BusinessUnitList;