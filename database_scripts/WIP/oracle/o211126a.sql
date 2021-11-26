/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/26/2021
   versions: 10.0.0.16
      issue: TWJ-6072
       desc: Add new column NOTIFI_TEMPLT in CONDITIONAL_FORMAT table, 
			 Insert default notification template for CONDITIONAL_FORMAT module in G_NOTIFICATION_TEMPLATE table
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	record_exists number := 0;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211126a';
  res := update_begin_step(filename, '10.0.0.16');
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
		BEGIN
			execute immediate 'ALTER TABLE CONDITIONAL_FORMAT ADD NOTIFI_TEMPLT VARCHAR2(100 CHAR) DEFAULT ''Shop Floor Notification''';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			SELECT COUNT(1) INTO record_exists FROM G_NOTIFICATION_TEMPLATE WHERE BUSINESS_UNIT = '???' AND MODULE_TYPE = 'CONDITIONAL_FORMAT' AND DESCRIPTION = 'Shop Floor Notification';
			
			IF (record_exists = 0) THEN
				INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, REVISED_BY, DATE_REVISED, CONTENT) 
				VALUES('Shop Floor Notification', '???', 'CONDITIONAL_FORMAT', 'Shop Floor Notification', 
					'SMTP_USERNAME', 'system', sysdate, 
					'<p>The Condition has been met for the following Work Order</p><p>Work Order: &lt;Work Order&gt;</p><p>Operation Code: &lt;Operation Code&gt;</p><p>Step Order: &lt;Step Order&gt;</p><p>Inventory Item Number: &lt;Inventory Item Number&gt;</p><p>Shelf Life Expiration Date: &lt;Shelf Life Expiration Date&gt;</p><p>Room Temperature Expiration Date: &lt;Room Temperature Expiration Date&gt;</p>');
			END IF;
		END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;