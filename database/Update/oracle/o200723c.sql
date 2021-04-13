/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/23/2020
   versions: WEB
      issue: TWJ-517
       desc: Insert default templates for dashboard alerts
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt Number;
BEGIN
  filename := 'o200723c';
  res := update_begin_step(filename, '10.0.0.14');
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
			FOR businessUnit IN (select DISTINCT BUSINESS_UNIT FROM  G_BUSINESS_UNIT)
			LOOP
				select count(1) into cnt from G_NOTIFICATION_TEMPLATE where BUSINESS_UNIT = businessUnit.BUSINESS_UNIT and DESCRIPTION = 'Default High Alert Notification' and MODULE_TYPE = 'DASHBO';
				IF cnt < 1 THEN
					BEGIN
						INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) VALUES('Default High Alert Notification', businessUnit.BUSINESS_UNIT, 'DASHBO','Trend <Trend Name> Has Reached or Exceeded the High Alert', 'SMTP_USERNAME', 'The email is being sent to let you know that the Dashboard Trend <Trend Name>, has reached or exceeded the high limit <Limit> with the Value of <Value>.');
					END;
					END IF;
				select count(1) into cnt from G_NOTIFICATION_TEMPLATE where BUSINESS_UNIT = businessUnit.BUSINESS_UNIT and DESCRIPTION = 'Default Low Alert Notification' and MODULE_TYPE = 'DASHBO';
				IF cnt < 1 THEN
					BEGIN
						INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) VALUES('Default Low Alert Notification', businessUnit.BUSINESS_UNIT, 'DASHBO','Trend <Trend Name> Has Reached or Gone Below the Low Alert', 'SMTP_USERNAME', 'The email is being sent to let you know that the Dashboard Trend <Trend Name>, has reached or gone below the low limit <Limit> with the Value of <Value>.');
					END;
					END IF;
			 END LOOP;
		END;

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