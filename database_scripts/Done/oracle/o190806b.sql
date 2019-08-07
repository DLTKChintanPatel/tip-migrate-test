/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: Populate G_NOTIFICATION_TEMPLATE data for NC
 New Fields: 
*/

set escape on;

INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default NC Notification Template', BUSINESS_UNIT, 'NC', 'TIPQA Alert', 'SMTP_USERNAME', 'NC document \&lt;NC Number\&gt; Quantity Nonconforming \&lt;NC_QTY_NC\&gt; at Status \&lt;NC Status\&gt; in Business Unit \&lt;NONCONFORM.BUSINESS_UNIT\&gt; was assigned to \&lt;NONCONFORM.NC_WHO_RESP\&gt; (\&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL\&gt;) by \&lt;NONCONFORM.WHO_MODIFIED\&gt; ( \&lt;WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL\&gt; ) on \&lt;NONCONFORM.DATE_MODIFIED\&gt; \&lt;WITH_COMMENTS\&gt;' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT 'Default NC Escalation Template', BUSINESS_UNIT, 'NC', 'TIPQA Alert', 'SMTP_USERNAME', 'Nonconformance \&lt;NC Number\&gt; Part Number \&lt;Part Number\&gt; Quantity \&lt;NC_QTY_NC\&gt; is assigned to \&lt;NONCONFORM.NC_WHO_RESP\&gt; (\&lt;NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL\&gt;) with action overdue and has been escalated. Last Action \&lt;NONCONFORM.DATE_MODIFIED\&gt; Business Unit \&lt;NONCONFORM.BUSINESS_UNIT\&gt;. NC Summary: \&lt;NONCONFORM.NC_SUMMARY\&gt;' FROM G_BUSINESS_UNIT WHERE R_STATUS = 'A';

Insert Into SQL_UPDATE values ('o190806b', '7.10.10', SYSDATE, SYSDATE);
