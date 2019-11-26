INSERT INTO
G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT)
SELECT 'Default SN Notification Template', BUSINESS_UNIT, 'SN', 'TIPQA Alert', 'SMTP_USERNAME',
'<p>The Following Configuration has been changed:</p><p>&lt;Upper Level&gt;</p><p><br></p><p>Lower level Part Numbers Added:</p><p>&lt;Added Data&gt;</p><p><br></p><p>Lower level Part Numbers Removed:</p><p>&lt;Removed Data&gt;</p><p><br></p><p>On: &lt;Sysdate&gt;</p><p>By: &lt;Current User&gt;</p>.'
FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A'