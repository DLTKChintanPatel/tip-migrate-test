/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: enosis
       date: 04/13/2020
   versions: 10.0.0.12
      issue: TQ-2307
       desc: Add column in GT Type Ext for Program notification template. Insert the default template for all business unit. Update the program notification template value to default for existing gtType 
*/

set serveroutput on;
set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200413a';
  res := update_begin_step(filename, '10.0.0.12');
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
    Execute Immediate 'ALTER TABLE GT_TYPE_EXT ADD GT_PRG_NOTIF_TEMPLT VARCHAR2(100 CHAR) DEFAULT ''Default GT Program Notification Template'' NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
    Execute Immediate 'ALTER TABLE GT_TYPE_EXT_HIST ADD GT_PRG_NOTIF_TEMPLT VARCHAR2(100 CHAR) DEFAULT ''Default GT Program Notification Template'' NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

    Execute Immediate 'UPDATE GT_TYPE_EXT SET GT_PRG_NOTIF_TEMPLT = ''Default GT Program Notification Template'' WHERE GT_PRG_NOTIF_TEMPLT IS NULL';
    Execute Immediate 'UPDATE GT_TYPE_EXT_HIST SET GT_PRG_NOTIF_TEMPLT = ''Default GT Program Notification Template'' WHERE GT_PRG_NOTIF_TEMPLT IS NULL';

    INSERT INTO 
      G_NOTIFICATION_TEMPLATE
      (DESCRIPTION,
      BUSINESS_UNIT,
      MODULE_TYPE,
      SUBJECT,
      FROM_EMAIL,
      CONTENT)
    SELECT 'Default GT Program Notification Template',
      BUSINESS_UNIT,
      'GT',
      'Asset Number <ASSET_NUMBER> has Been Checked out to Customer <CUSTOMER_NUMBER>',
      'SMTP_USERNAME',
      '<p>GT Asset &lt;ASSET_NUMBER&gt; in  Asset Type(&lt;GT_TYPE&gt;) and Stock Room Location (&lt;STOCK_ROOM&gt;) has Been Checked out to Customer (&lt;CUSTOMER_NUMBER&gt;).</p><p><br></p><p>Calibration Due (&lt;CALIBRATION_DUE_DATE&gt;), Transaction Due (&lt;TRANSACTION_DUE_DATE&gt;) or Preventive Maintenance Due (&lt;PM_DUE_DATE&gt;) in Business Unit &lt;BUSINESS_UNIT&gt;</p><p>&lt;CHECKED_OUT_BY&gt; &lt;CHECKED_OUT_BY.FIRSTNAME_LASTNAME_EMAIL&gt;</p>'
    FROM G_BUSINESS_UNIT
    WHERE R_STATUS = 'A'
      AND BUSINESS_UNIT NOT IN (
        SELECT BUSINESS_UNIT
      FROM G_NOTIFICATION_TEMPLATE
      WHERE DESCRIPTION = 'Default GT Program Notification Template' AND MODULE_TYPE = 'GT');
  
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