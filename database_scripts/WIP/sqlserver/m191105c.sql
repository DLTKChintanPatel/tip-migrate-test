BEGIN
  FOR product in (SELECT BUSINESS_UNIT FROM G_BUSINESS_UNIT)
  LOOP
     INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) 
        VALUES ('Default AM Notification Template',@BusinessUnit,'AM','TIPQA Alert','SMTP_USERNAME','Audit &lt;Sequence Number&gt; was assigned to &lt;Assigned To&gt; for completion on &lt;Audit Due Date&gt;. Status of audit is &lt;Audit Status&gt;.');
  END LOOP;
END;