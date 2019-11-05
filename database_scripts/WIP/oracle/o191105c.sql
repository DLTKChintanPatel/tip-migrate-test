SELECT DISTINCT(BUSINESS_UNIT) INTO #BusinessUnitList FROM G_BUSINESS_UNIT;
WHILE (SELECT Count(*) FROM #BusinessUnitList) > 0
BEGIN
    DECLARE @BusinessUnit NVARCHAR(3);
    SELECT @BusinessUnit = MAX(BUSINESS_UNIT) FROM #BusinessUnitList;
    
    INSERT INTO dbo.G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)
        VALUES ('Default AM Notification Template',@BusinessUnit,'AM','TIPQA Alert','SMTP_USERNAME','Audit &lt;Sequence Number&gt; was assigned to &lt;Assigned To&gt; for completion on &lt;Audit Due Date&gt;. Status of audit is &lt;Audit Status&gt;.');
        
    DELETE FROM #BusinessUnitList WHERE BUSINESS_UNIT = @BusinessUnit;
END

DROP TABLE #BusinessUnitList;